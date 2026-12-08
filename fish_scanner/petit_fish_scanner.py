import ctypes
from ctypes import wintypes
import json
import os
import threading
import time
import tkinter as tk
from tkinter import ttk

import cv2
import numpy as np
from PIL import ImageGrab, Image, ImageTk
from pynput import keyboard

try:
    ctypes.windll.user32.SetProcessDPIAware()
except Exception:
    pass


def get_monitors():
    monitors = []

    def cb(h_mon, hdc_mon, lprc_mon, dw_data):
        r = lprc_mon.contents
        monitors.append((r.left, r.top, r.right, r.bottom))
        return 1

    proc_type = ctypes.WINFYPE if hasattr(ctypes, "WINFYPE") else ctypes.WINFUNCTYPE
    cb_type = proc_type(ctypes.c_int, wintypes.HMONITOR, wintypes.HDC, ctypes.POINTER(wintypes.RECT), wintypes.LPARAM)
    ctypes.windll.user32.EnumDisplayMonitors(None, None, cb_type(cb), 0)
    return monitors or [(0, 0, 1920, 1080)]


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_JSON_PATH = os.path.abspath(os.path.join(BASE_DIR, "..", "data.json"))
CONFIG_PATH = os.path.join(BASE_DIR, "scanner_config.json")

DEFAULT_CONFIG = {
    "monitor_idx": 1,         # Mặc định quét trên Màn 2 (index 1); tự lùi về 0 nếu chỉ có 1 màn
    "frames": 9,              # Số frame lấy mẫu
    "interval_ms": 45,        # Khoảng cách giữa các frame (~0.45s tổng)
    "dark_offset": 15,        # Độ chênh tối so với nền nước xung quanh
    "perspective_k": 0.45,    # Hệ số bù phối cảnh 3D (bóng càng xa/cao càng được nhân bù)
    "thresh_s_max": 750,      # <= 750 px^2 -> Bóng Nhỏ (S)
    "thresh_m_max": 1800,     # <= 1800 px^2 -> Bóng Vừa (M)
    "thresh_l_max": 3600,     # <= 3600 px^2 -> Bóng Lớn (L), > -> XL
}


def load_config():
    cfg = dict(DEFAULT_CONFIG)
    if os.path.exists(CONFIG_PATH):
        try:
            with open(CONFIG_PATH, "r", encoding="utf-8") as f:
                cfg.update(json.load(f))
        except Exception:
            pass
    return cfg


def save_config(cfg):
    try:
        with open(CONFIG_PATH, "w", encoding="utf-8") as f:
            json.dump(cfg, f, indent=2, ensure_ascii=False)
    except Exception:
        pass


def load_fish_data():
    if not os.path.exists(DATA_JSON_PATH):
        return []
    try:
        with open(DATA_JSON_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
            return data.get("fish", [])
    except Exception:
        return []


def is_water_around_contour(bgr_img, cnt):
    """
    Kiểm tra vòng viền xung quanh contour có phải là mặt nước không,
    để loại bỏ bóng cây/đá/cỏ ở trên bờ đất.
    """
    h, w = bgr_img.shape[:2]
    mask_cnt = np.zeros((h, w), dtype=np.uint8)
    cv2.drawContours(mask_cnt, [cnt], -1, 255, -1)

    k_ring = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (19, 19))
    dilated = cv2.dilate(mask_cnt, k_ring, iterations=1)
    ring_mask = cv2.subtract(dilated, mask_cnt) > 0

    ring_bgr = bgr_img[ring_mask]
    if len(ring_bgr) < 20:
        return False

    # Tính trung vị B, G, R của vùng nước xung quanh bóng
    med_b = float(np.median(ring_bgr[:, 0]))
    med_g = float(np.median(ring_bgr[:, 1]))
    med_r = float(np.median(ring_bgr[:, 2]))

    # Chuyển sang HSV để loại cỏ xanh lá rực (Hue 35..68, S >= 60) và đất nâu/vàng rực (Hue 5..30, R > B + 28)
    ring_hsv = cv2.cvtColor(ring_bgr.reshape(-1, 1, 3), cv2.COLOR_BGR2HSV).reshape(-1, 3)
    med_h = float(np.median(ring_hsv[:, 0]))
    med_s = float(np.median(ring_hsv[:, 1]))

    if med_s >= 55 and (35 <= med_h <= 68) and (med_g > med_b + 15):
        return False  # Cỏ xanh lá
    if (med_r > med_b + 28) and (med_s >= 45):
        return False  # Đất/cát nâu vàng rực
    return True


def detect_nearest_fish_shadow(bgr_img, dark_offset=15, perspective_k=0.45):
    """
    Quét vùng nước trước mặt nhân vật:
    - Lọc theo hình dáng cá (tỷ lệ dài/rộng, độ đặc solidity).
    - Lọc theo màu nước xung quanh (loại bóng cây/đá trên bờ đất).
    - Tách bóng 2 ngưỡng (Hysteresis) để ôm trọn thân + đuôi cá.
    """
    h, w = bgr_img.shape[:2]
    char_x, char_y = w / 2.0, h * 0.92

    lab = cv2.cvtColor(bgr_img, cv2.COLOR_BGR2LAB)
    l_chan = lab[:, :, 0]
    blurred = cv2.GaussianBlur(l_chan, (5, 5), 0)

    bg_l = cv2.medianBlur(blurred, 101)
    diff = bg_l.astype(np.int16) - blurred.astype(np.int16)

    core_mask = np.where(diff >= dark_offset, 255, 0).astype(np.uint8)
    soft_thresh = max(4, int(dark_offset * 0.42))
    soft_mask = np.where(diff >= soft_thresh, 255, 0).astype(np.uint8)

    k_open = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3))
    k_close = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))
    core_mask = cv2.morphologyEx(core_mask, cv2.MORPH_OPEN, k_open, iterations=1)
    soft_mask = cv2.morphologyEx(soft_mask, cv2.MORPH_CLOSE, k_close, iterations=2)

    num_labels, labels, stats, centroids = cv2.connectedComponentsWithStats(soft_mask, connectivity=8)

    best = None
    best_dist = 1e9
    max_allowed_area = min(9000.0, (w * h) * 0.15)

    for lbl in range(1, num_labels):
        area = stats[lbl, cv2.CC_STAT_AREA]
        if area < 100 or area > max_allowed_area:
            continue

        comp_mask_u8 = np.where(labels == lbl, 255, 0).astype(np.uint8)
        if not np.any(core_mask[comp_mask_u8 > 0] > 0):
            continue

        mx, my = centroids[lbl]
        dist_char = ((mx - char_x) ** 2 + (my - char_y) ** 2) ** 0.5
        if dist_char < h * 0.14 or my < h * 0.05:
            continue

        cnts, _ = cv2.findContours(comp_mask_u8, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        if not cnts:
            continue
        cnt = max(cnts, key=cv2.contourArea)
        cnt_area = cv2.contourArea(cnt)
        if cnt_area < 100:
            continue

        # Kiểm tra độ đặc (solidity) để loại bóng tán cây/nhiễu rách
        hull = cv2.convexHull(cnt)
        hull_area = cv2.contourArea(hull)
        if hull_area <= 0 or (cnt_area / hull_area) < 0.52:
            continue

        # Kiểm tra tỷ lệ dài/rộng
        rect = cv2.minAreaRect(cnt)
        rw, rh = rect[1]
        if min(rw, rh) <= 2:
            continue
        aspect = max(rw, rh) / min(rw, rh)
        if aspect > 7.5:
            continue

        # Kiểm tra xung quanh bóng có phải là mặt nước không
        if not is_water_around_contour(bgr_img, cnt):
            continue

        if dist_char < best_dist:
            best_dist = dist_char
            best = (cnt, cnt_area, mx, my, dist_char, rect)

    debug_img = bgr_img.copy()
    cv2.circle(debug_img, (int(char_x), int(char_y)), 6, (0, 255, 255), -1)

    if best is None:
        return None, None, None, None, debug_img

    cnt, raw_area, mx, my, dist_char, rect = best
    norm_far = max(0.0, min(1.0, (char_y - my) / max(1.0, h * 0.85)))
    comp_factor = 1.0 + perspective_k * norm_far
    comp_area = raw_area * comp_factor
    major_axis = max(rect[1][0], rect[1][1]) * (comp_factor ** 0.5)

    cv2.drawContours(debug_img, [cnt], -1, (0, 255, 100), 2)
    cv2.line(debug_img, (int(char_x), int(char_y)), (int(mx), int(my)), (56, 189, 248), 1)
    return comp_area, major_axis, dist_char, cnt, debug_img


class FishScannerApp:
    def __init__(self, root):
        self.root = root
        self.root.title("Petit Planet - Quét Bóng Cá")
        self.root.attributes("-topmost", True)
        self.root.geometry("370x600+20+20")
        self.root.configure(bg="#0f172a")

        self.cfg = load_config()
        self.monitors = get_monitors()
        if self.cfg.get("monitor_idx", 1) >= len(self.monitors):
            self.cfg["monitor_idx"] = 0
        self.fish_list = load_fish_data()
        self.scanning = False
        self.auto_mode = False
        self.last_median_area = None
        self.preview_photo = None
        self.current_tier = None

        self._build_ui()
        self._move_window_to_monitor()
        self._start_hotkey_listener()

    def _move_window_to_monitor(self):
        idx = self.cfg.get("monitor_idx", 0)
        left, top, _, _ = self.monitors[idx]
        self.root.geometry(f"370x625+{left + 20}+{top + 20}")

    def _get_forward_water_bbox(self):
        idx = self.cfg.get("monitor_idx", 0)
        left, top, right, bottom = self.monitors[idx]
        mw = right - left
        mh = bottom - top
        # Quét vùng phía trước mặt nhân vật trên màn hình đã chọn
        x1 = int(left + mw * 0.28)
        y1 = int(top + mh * 0.16)
        x2 = int(left + mw * 0.72)
        y2 = int(top + mh * 0.58)
        return (x1, y1, x2, y2)

    def _build_ui(self):
        style = ttk.Style()
        style.theme_use("clam")
        style.configure("TCombobox", fieldbackground="#1e293b", background="#1e293b", foreground="#f8fafc")

        header = tk.Frame(self.root, bg="#0f172a", padx=12, pady=8)
        header.pack(fill="x")
        tk.Label(
            header,
            text="Quét Bóng Cá Trước Mặt Nhân Vật",
            font=("Segoe UI", 11, "bold"),
            fg="#fbbf24",
            bg="#0f172a",
        ).pack(anchor="w")
        tk.Label(
            header,
            text="Không cần di chuột! Hướng mặt ra nước rồi nhấn F7 (hoặc bật Auto)",
            font=("Segoe UI", 8),
            fg="#94a3b8",
            bg="#0f172a",
        ).pack(anchor="w")

        # Result Card
        res_frame = tk.Frame(self.root, bg="#1e293b", padx=12, pady=10, highlightbackground="#334155", highlightthickness=1)
        res_frame.pack(fill="x", padx=12, pady=4)

        self.lbl_size = tk.Label(
            res_frame, text="Chờ quét (F7)...", font=("Segoe UI", 16, "bold"), fg="#38bdf8", bg="#1e293b"
        )
        self.lbl_size.pack(anchor="w")
        self.lbl_stats = tk.Label(
            res_frame, text="Đo 9 frame (~0.45s), tự tìm bóng gần nhân vật & bù phối cảnh", font=("Segoe UI", 8), fg="#cbd5e1", bg="#1e293b"
        )
        self.lbl_stats.pack(anchor="w", pady=(2, 0))

        # Auto toggle
        auto_row = tk.Frame(self.root, bg="#0f172a", padx=12)
        auto_row.pack(fill="x")
        self.var_auto = tk.BooleanVar(value=False)
        tk.Checkbutton(
            auto_row,
            text="Tự động quét liên tục mỗi 0.7 giây",
            variable=self.var_auto,
            bg="#0f172a",
            fg="#86efac",
            selectcolor="#1e293b",
            activebackground="#0f172a",
            font=("Segoe UI", 9, "bold"),
            command=self._toggle_auto,
        ).pack(side="left")

        # Preview Canvas
        self.preview_label = tk.Label(self.root, bg="#020617", width=220, height=130)
        self.preview_label.pack(pady=5)

        # Calibration & Sensitivity Controls
        ctrl_frame = tk.Frame(self.root, bg="#1e293b", padx=10, pady=8)
        ctrl_frame.pack(fill="x", padx=12, pady=4)

        row1 = tk.Frame(ctrl_frame, bg="#1e293b")
        row1.pack(fill="x")
        tk.Label(row1, text="Độ nhạy tối:", font=("Segoe UI", 9), fg="#cbd5e1", bg="#1e293b").pack(side="left")
        self.var_offset = tk.IntVar(value=self.cfg["dark_offset"])
        tk.Scale(
            row1,
            from_=5,
            to=35,
            orient="horizontal",
            variable=self.var_offset,
            bg="#1e293b",
            fg="#f8fafc",
            highlightthickness=0,
            length=150,
            command=lambda _: self._save_offset(),
        ).pack(side="right")

        cal_row = tk.Frame(ctrl_frame, bg="#1e293b")
        cal_row.pack(fill="x", pady=(6, 0))
        tk.Button(
            cal_row, text="Đặt ngưỡng S", bg="#334155", fg="#fff", relief="flat", font=("Segoe UI", 8, "bold"),
            command=lambda: self._calibrate("S")
        ).pack(side="left", expand=True, fill="x", padx=2)
        tk.Button(
            cal_row, text="Đặt ngưỡng M", bg="#334155", fg="#fff", relief="flat", font=("Segoe UI", 8, "bold"),
            command=lambda: self._calibrate("M")
        ).pack(side="left", expand=True, fill="x", padx=2)
        tk.Button(
            cal_row, text="Đặt ngưỡng L", bg="#334155", fg="#fff", relief="flat", font=("Segoe UI", 8, "bold"),
            command=lambda: self._calibrate("L")
        ).pack(side="left", expand=True, fill="x", padx=2)

        # Location & Monitor filter
        mon_frame = tk.Frame(self.root, bg="#0f172a", padx=12, pady=2)
        mon_frame.pack(fill="x")
        tk.Label(mon_frame, text="Màn hình game:", font=("Segoe UI", 9), fg="#94a3b8", bg="#0f172a").pack(side="left")
        mon_names = [f"Màn {i+1} ({m[2]-m[0]}x{m[3]-m[1]})" for i, m in enumerate(self.monitors)]
        self.var_mon = tk.StringVar(value=mon_names[self.cfg["monitor_idx"]])
        cb_mon = ttk.Combobox(mon_frame, textvariable=self.var_mon, values=mon_names, state="readonly", width=18)
        cb_mon.pack(side="right")
        cb_mon.bind("<<ComboboxSelected>>", lambda _: self._on_monitor_change(cb_mon.current()))

        loc_frame = tk.Frame(self.root, bg="#0f172a", padx=12, pady=4)
        loc_frame.pack(fill="x")
        tk.Label(loc_frame, text="Lọc vùng nước:", font=("Segoe UI", 9), fg="#94a3b8", bg="#0f172a").pack(side="left")
        self.var_loc = tk.StringVar(value="Tất cả")
        cb = ttk.Combobox(
            loc_frame,
            textvariable=self.var_loc,
            values=["Tất cả", "Biển", "Sông", "Hồ thấp", "Hồ trên núi"],
            state="readonly",
            width=16,
        )
        cb.pack(side="right")
        cb.bind("<<ComboboxSelected>>", lambda _: self._update_fish_matches())

        tk.Label(
            self.root, text="Cá có thể ra (xếp theo giá cao nhất):", font=("Segoe UI", 9, "bold"), fg="#cbd5e1", bg="#0f172a"
        ).pack(anchor="w", padx=12)

        self.listbox = tk.Listbox(
            self.root, bg="#1e293b", fg="#f1f5f9", font=("Segoe UI", 9), height=7, bd=0, highlightthickness=1, highlightbackground="#334155"
        )
        self.listbox.pack(fill="both", expand=True, padx=12, pady=(4, 10))

    def _on_monitor_change(self, idx):
        if 0 <= idx < len(self.monitors):
            self.cfg["monitor_idx"] = idx
            save_config(self.cfg)
            self._move_window_to_monitor()

    def _toggle_auto(self):
        self.auto_mode = self.var_auto.get()
        if self.auto_mode:
            self._auto_loop()

    def _auto_loop(self):
        if not self.auto_mode:
            return
        if not self.scanning:
            threading.Thread(target=self.run_scan, daemon=True).start()
        self.root.after(700, self._auto_loop)

    def _save_offset(self):
        self.cfg["dark_offset"] = self.var_offset.get()
        save_config(self.cfg)

    def _calibrate(self, tier):
        if self.last_median_area is None:
            self.lbl_stats.config(text="Hãy bấm F7 quét 1 bóng mẫu trước khi đặt ngưỡng!")
            return
        val = int(self.last_median_area * 1.15)
        if tier == "S":
            self.cfg["thresh_s_max"] = val
            if self.cfg["thresh_m_max"] <= val:
                self.cfg["thresh_m_max"] = val + 600
            if self.cfg["thresh_l_max"] <= self.cfg["thresh_m_max"]:
                self.cfg["thresh_l_max"] = self.cfg["thresh_m_max"] + 1200
        elif tier == "M":
            self.cfg["thresh_m_max"] = max(val, self.cfg["thresh_s_max"] + 200)
            if self.cfg["thresh_l_max"] <= self.cfg["thresh_m_max"]:
                self.cfg["thresh_l_max"] = self.cfg["thresh_m_max"] + 1000
        elif tier == "L":
            self.cfg["thresh_l_max"] = max(val, self.cfg["thresh_m_max"] + 200)
        save_config(self.cfg)
        self.lbl_stats.config(text=f"Đã lưu ngưỡng {tier} <= {self.cfg[f'thresh_{tier.lower()}_max']} px^2")

    def _classify_area(self, area):
        if area <= self.cfg["thresh_s_max"]:
            return "S", "Bóng Nhỏ (S)", "#94a3b8"
        if area <= self.cfg["thresh_m_max"]:
            return "M", "Bóng Vừa (M)", "#38bdf8"
        if area <= self.cfg["thresh_l_max"]:
            return "L", "Bóng Lớn (L)", "#f472b6"
        return "XL", "Bóng Rất Lớn (XL)", "#fbbf24"

    def _update_fish_matches(self):
        self.listbox.delete(0, tk.END)
        if not self.current_tier:
            return
        loc_map = {
            "Biển": "sea",
            "Sông": "river",
            "Hồ thấp": "lowland_lake",
            "Hồ trên núi": "mountain_lake",
        }
        sel_loc = loc_map.get(self.var_loc.get())
        matches = [
            f for f in self.fish_list
            if f.get("sizeTier") == self.current_tier and (not sel_loc or f.get("locCat") == sel_loc)
        ]
        matches.sort(key=lambda x: x.get("price", 0), reverse=True)
        for f in matches[:15]:
            self.listbox.insert(
                tk.END,
                f"{f['name']} | {f.get('price', 0)} Dough | {f.get('location', '')} ({f.get('time', '')})"
            )

    def _start_hotkey_listener(self):
        def on_press(key):
            if key == keyboard.Key.f7 and not self.scanning:
                threading.Thread(target=self.run_scan, daemon=True).start()

        listener = keyboard.Listener(on_press=on_press)
        listener.daemon = True
        listener.start()

    def run_scan(self):
        self.scanning = True
        try:
            bbox = self._get_forward_water_bbox()
            if not self.auto_mode:
                self.root.after(0, lambda: self.lbl_size.config(text="Đang quét 9 frame...", fg="#facc15"))

            areas = []
            axes = []
            dists = []
            last_debug = None
            n_frames = self.cfg["frames"]
            delay = self.cfg["interval_ms"] / 1000.0
            offset = self.cfg["dark_offset"]
            pk = self.cfg.get("perspective_k", 0.45)

            for _ in range(n_frames):
                t0 = time.perf_counter()
                shot = ImageGrab.grab(bbox=bbox, all_screens=True)
                bgr = cv2.cvtColor(np.array(shot), cv2.COLOR_RGB2BGR)
                area, axis, dist_c, _, dbg = detect_nearest_fish_shadow(bgr, dark_offset=offset, perspective_k=pk)
                if area is not None:
                    areas.append(area)
                    axes.append(axis)
                    dists.append(dist_c)
                    last_debug = dbg
                elif last_debug is None:
                    last_debug = dbg
                elapsed = time.perf_counter() - t0
                if elapsed < delay:
                    time.sleep(delay - elapsed)

            self.root.after(0, lambda: self._render_result(areas, axes, dists, n_frames, last_debug))
        finally:
            self.scanning = False

    def _render_result(self, areas, axes, dists, total_frames, dbg_bgr):
        if dbg_bgr is not None:
            rgb = cv2.cvtColor(dbg_bgr, cv2.COLOR_BGR2RGB)
            pil_img = Image.fromarray(rgb).resize((220, 130), Image.Resampling.LANCZOS)
            self.preview_photo = ImageTk.PhotoImage(pil_img)
            self.preview_label.config(image=self.preview_photo)

        if len(areas) < 3:
            self.lbl_size.config(text="Chưa thấy bóng cá trước mặt", fg="#f43f5e")
            self.lbl_stats.config(text=f"Bắt được {len(areas)}/{total_frames} frame. Đứng sát mép nước hướng mặt ra bóng.")
            return

        med_area = float(np.median(areas))
        med_axis = float(np.median(axes))
        med_dist = float(np.median(dists))
        self.last_median_area = med_area

        tier, label, color = self._classify_area(med_area)
        self.current_tier = tier

        self.lbl_size.config(text=label, fg=color)
        self.lbl_stats.config(
            text=f"Trung vị: {int(med_area)} px^2 | Dài ~{int(med_axis)} px | Cách NV ~{int(med_dist)} px ({len(areas)}/{total_frames})"
        )
        self._update_fish_matches()


if __name__ == "__main__":
    root = tk.Tk()
    app = FishScannerApp(root)
    root.mainloop()
