// Auto-synced fallback for file:/// mode. Primary source: data.json
window.PETIT_PLANET_DATA = {
  "meta": {
    "game": "Petit Planet",
    "version": "1.0 (Community Verified)",
    "lastUpdated": "2026-12-05",
    "note": "Tách riêng dữ liệu để dễ dàng cập nhật thêm công thức mới từ wiki hoặc dump game."
  },
  "mechanics": [
    {
      "id": "same-species",
      "icon": "🧬",
      "title": "Cùng loài mới lai được",
      "desc": "Chỉ các bông hoa CÙNG LOÀI đặt cạnh nhau mới có thể thụ phấn chéo (VD: Hướng dương + Hướng dương). Trồng khác loài cạnh nhau sẽ không ra hoa lai."
    },
    {
      "id": "empty-tile",
      "icon": "🌱",
      "title": "Bắt buộc chừa ô đất trống kế bên",
      "desc": "Xung quanh cặp hoa bố mẹ phải có ít nhất 1 ô đất màu mỡ đang trống để mầm hoa lai mới có chỗ mọc lên."
    },
    {
      "id": "daily-cap",
      "icon": "⏳",
      "title": "Giới hạn ~10 hoa mới / ngày / hành tinh",
      "desc": "Mỗi hành tinh chỉ mọc tối đa khoảng 10 bông hoa mới sau mỗi lần reset ngày. Đừng tưới quá nhiều hoa thường cùng lúc kẻo bị ăn hết lượt của hoa hiếm."
    },
    {
      "id": "coop-water",
      "icon": "💧",
      "title": "Tưới nước mỗi ngày & Co-op",
      "desc": "Phải tưới nước cho cây bố mẹ hàng ngày. Nhờ bạn bè hoặc hàng xóm sang tưới hộ sẽ tăng mạnh tỷ lệ đột biến ra màu hiếm."
    },
    {
      "id": "plant-vs-pick",
      "icon": "⛏️",
      "title": "Phân biệt 'Plant' (Cả gốc) và 'Picked' (Hoa hái)",
      "desc": "Dùng xẻng đào cả cây có chữ 'Plant' mới đem đi trồng lại để lai tiếp được. Hoa đã hái chỉ dùng làm thuốc nhuộm tóc, tặng quà hoặc chế đồ."
    }
  ],
  "flowers": [
    {
      "id": "sunflower",
      "name": "Sunflower",
      "viName": "Hướng Dương",
      "galaxy": "Taffeh Galaxy",
      "emoji": "🌻",
      "colors": {
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true
        },
        "red": {
          "name": "Red",
          "viName": "Đỏ",
          "hex": "#ef4444",
          "base": true
        },
        "green": {
          "name": "Green",
          "viName": "Xanh Lá",
          "hex": "#22c55e",
          "base": true
        },
        "tangerine": {
          "name": "Tangerine",
          "viName": "Cam Quýt",
          "hex": "#f97316",
          "base": false,
          "tier": "Hybrid"
        },
        "cream": {
          "name": "Cream",
          "viName": "Kem",
          "hex": "#fef3c7",
          "base": false,
          "tier": "Hybrid"
        },
        "pastel_pink": {
          "name": "Pastel Pink",
          "viName": "Hồng Pastel",
          "hex": "#f9a8d4",
          "base": false,
          "tier": "Rare"
        }
      },
      "recipes": [
        {
          "result": "tangerine",
          "parents": [
            [
              "yellow",
              "red"
            ]
          ]
        },
        {
          "result": "cream",
          "parents": [
            [
              "green",
              "green"
            ]
          ]
        },
        {
          "result": "pastel_pink",
          "parents": [
            [
              "tangerine",
              "cream"
            ]
          ]
        }
      ]
    },
    {
      "id": "lily",
      "name": "Lily",
      "viName": "Hoa Loa Kèn (Lily)",
      "galaxy": "Hexia Galaxy",
      "emoji": "🌷",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true
        },
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true
        },
        "golden_yellow": {
          "name": "Golden Yellow",
          "viName": "Vàng Kim",
          "hex": "#eab308",
          "base": false,
          "tier": "Hybrid"
        },
        "mauve": {
          "name": "Mauve",
          "viName": "Tím Hoa Cà",
          "hex": "#c084fc",
          "base": false,
          "tier": "Hybrid"
        },
        "black_velvet": {
          "name": "Black Velvet",
          "viName": "Nhung Đen",
          "hex": "#334155",
          "base": false,
          "tier": "Rare"
        }
      },
      "recipes": [
        {
          "result": "golden_yellow",
          "parents": [
            [
              "white",
              "yellow"
            ]
          ]
        },
        {
          "result": "mauve",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ]
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "mauve",
              "mauve"
            ]
          ]
        }
      ]
    },
    {
      "id": "king_protea",
      "name": "King Protea",
      "viName": "Hoàng Đế (King Protea)",
      "galaxy": "Taffeh Galaxy",
      "emoji": "👑",
      "colors": {
        "red": {
          "name": "Red",
          "viName": "Đỏ",
          "hex": "#ef4444",
          "base": true
        },
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true
        },
        "purple": {
          "name": "Purple",
          "viName": "Tím",
          "hex": "#9333ea",
          "base": true
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Hybrid"
        },
        "russet": {
          "name": "Russet",
          "viName": "Nâu Đỏ",
          "hex": "#9a3412",
          "base": false,
          "tier": "Hybrid"
        },
        "sunset": {
          "name": "Sunset",
          "viName": "Hoàng Hôn",
          "hex": "#fb7185",
          "base": false,
          "tier": "Rare"
        }
      },
      "recipes": [
        {
          "result": "blush",
          "parents": [
            [
              "red",
              "white"
            ],
            [
              "purple",
              "white"
            ]
          ]
        },
        {
          "result": "russet",
          "parents": [
            [
              "red",
              "purple"
            ],
            [
              "red",
              "red"
            ]
          ]
        },
        {
          "result": "sunset",
          "parents": [
            [
              "russet",
              "russet"
            ]
          ]
        }
      ]
    },
    {
      "id": "mooncycle_rose",
      "name": "Mooncycle Rose",
      "viName": "Hoa Hồng Mooncycle",
      "galaxy": "Hexia Galaxy",
      "emoji": "🌹",
      "colors": {
        "pink": {
          "name": "Pink",
          "viName": "Hồng",
          "hex": "#f472b6",
          "base": true
        },
        "blue": {
          "name": "Blue",
          "viName": "Xanh Dương",
          "hex": "#3b82f6",
          "base": true
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true
        },
        "mauve": {
          "name": "Mauve",
          "viName": "Tím Hoa Cà",
          "hex": "#c084fc",
          "base": false,
          "tier": "Hybrid"
        },
        "cream": {
          "name": "Cream",
          "viName": "Kem",
          "hex": "#fef3c7",
          "base": false,
          "tier": "Hybrid"
        },
        "black_velvet": {
          "name": "Black Velvet",
          "viName": "Nhung Đen",
          "hex": "#334155",
          "base": false,
          "tier": "Rare"
        }
      },
      "recipes": [
        {
          "result": "mauve",
          "parents": [
            [
              "pink",
              "blue"
            ]
          ]
        },
        {
          "result": "cream",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ]
        },
        {
          "result": "black_velvet",
          "parents": [
            [
              "mauve",
              "mauve"
            ]
          ]
        }
      ]
    },
    {
      "id": "daisy",
      "name": "Daisy",
      "viName": "Hoa Cúc (Daisy)",
      "galaxy": "Hexia Galaxy",
      "emoji": "🌼",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true
        },
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true
        },
        "champagne": {
          "name": "Champagne",
          "viName": "Vàng Sâm Panh",
          "hex": "#fde68a",
          "base": false,
          "tier": "Hybrid"
        },
        "lime": {
          "name": "Lime",
          "viName": "Xanh Chanh",
          "hex": "#84cc16",
          "base": false,
          "tier": "Hybrid"
        },
        "violet": {
          "name": "Violet",
          "viName": "Tím Violet",
          "hex": "#8b5cf6",
          "base": false,
          "tier": "Rare"
        }
      },
      "recipes": [
        {
          "result": "champagne",
          "parents": [
            [
              "white",
              "yellow"
            ]
          ]
        },
        {
          "result": "lime",
          "parents": [
            [
              "teal",
              "teal"
            ]
          ]
        },
        {
          "result": "violet",
          "parents": [
            [
              "champagne",
              "lime"
            ]
          ]
        }
      ]
    },
    {
      "id": "amaryllis",
      "name": "Amaryllis",
      "viName": "Hoa Loa Kèn Đỏ (Amaryllis)",
      "galaxy": "Taffeh Galaxy",
      "emoji": "🌺",
      "colors": {
        "orange": {
          "name": "Orange",
          "viName": "Cam",
          "hex": "#fb923c",
          "base": true
        },
        "red": {
          "name": "Red",
          "viName": "Đỏ",
          "hex": "#ef4444",
          "base": true
        },
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true
        },
        "canary": {
          "name": "Canary",
          "viName": "Vàng Hoàng Yến",
          "hex": "#fde047",
          "base": false,
          "tier": "Hybrid"
        },
        "blush": {
          "name": "Blush",
          "viName": "Hồng Phấn",
          "hex": "#fda4af",
          "base": false,
          "tier": "Hybrid"
        },
        "lime": {
          "name": "Lime",
          "viName": "Xanh Chanh",
          "hex": "#84cc16",
          "base": false,
          "tier": "Rare"
        }
      },
      "recipes": [
        {
          "result": "canary",
          "parents": [
            [
              "orange",
              "white"
            ]
          ]
        },
        {
          "result": "blush",
          "parents": [
            [
              "red",
              "white"
            ]
          ]
        },
        {
          "result": "lime",
          "parents": [
            [
              "canary",
              "canary"
            ]
          ]
        }
      ]
    },
    {
      "id": "bellflower",
      "name": "Bellflower",
      "viName": "Hoa Chuông (Bellflower)",
      "galaxy": "Starsea / Island",
      "emoji": "🔔",
      "colors": {
        "white": {
          "name": "White",
          "viName": "Trắng",
          "hex": "#f8fafc",
          "base": true
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true
        },
        "yellow": {
          "name": "Yellow",
          "viName": "Vàng",
          "hex": "#facc15",
          "base": true
        },
        "pink": {
          "name": "Pink",
          "viName": "Hồng",
          "hex": "#f472b6",
          "base": true
        },
        "coral": {
          "name": "Coral",
          "viName": "San Hô",
          "hex": "#fb7185",
          "base": false,
          "tier": "Hybrid"
        },
        "sky_blue": {
          "name": "Sky Blue",
          "viName": "Xanh Da Trời",
          "hex": "#38bdf8",
          "base": false,
          "tier": "Hybrid"
        },
        "starlace": {
          "name": "Starlace",
          "viName": "Starlace (Ánh Sao)",
          "hex": "#e0e7ff",
          "base": false,
          "tier": "Stellar"
        }
      },
      "recipes": [
        {
          "result": "coral",
          "parents": [
            [
              "white",
              "white"
            ]
          ]
        },
        {
          "result": "sky_blue",
          "parents": [
            [
              "teal",
              "yellow"
            ]
          ]
        },
        {
          "result": "starlace",
          "parents": [
            [
              "white",
              "pink"
            ]
          ]
        }
      ]
    },
    {
      "id": "violet",
      "name": "Violet",
      "viName": "Hoa Violet",
      "galaxy": "Starsea / Island",
      "emoji": "🪻",
      "colors": {
        "violet": {
          "name": "Violet",
          "viName": "Tím",
          "hex": "#8b5cf6",
          "base": true
        },
        "pink": {
          "name": "Pink",
          "viName": "Hồng",
          "hex": "#f472b6",
          "base": true
        },
        "teal": {
          "name": "Teal",
          "viName": "Xanh Ngọc",
          "hex": "#14b8a6",
          "base": true
        },
        "fuchsia": {
          "name": "Fuchsia",
          "viName": "Hồng Cánh Sen",
          "hex": "#d946ef",
          "base": false,
          "tier": "Hybrid"
        },
        "nightstar": {
          "name": "Nightstar",
          "viName": "Nightstar (Sao Đêm)",
          "hex": "#312e81",
          "base": false,
          "tier": "Stellar",
          "note": "Cần lai tạo trong lưới 3x3 chừa ô trống và tưới ~3 ngày liên tục (đang cập nhật công thức cặp chính xác)."
        }
      },
      "recipes": [
        {
          "result": "fuchsia",
          "parents": [
            [
              "violet",
              "pink"
            ]
          ]
        }
      ]
    }
  ],
  "crops": [
    {
      "id": "plump",
      "name": "Plump Crop (Nông sản Mập/Khổng lồ)",
      "badge": "Bước 1",
      "color": "#38bdf8",
      "layoutDesc": "Trồng CÙNG 1 LOẠI CÂY thành khối sát nhau (khối 2×2 hoặc 2×3, từ 4–6 ô trở lên).",
      "fertilizer": "Bón phân Quality / QualityPro Fertilizer để tăng tỷ lệ đột biến.",
      "grid": [
        [
          "Cây A",
          "Cây A",
          "Cây A"
        ],
        [
          "Cây A",
          "Cây A",
          "Cây A"
        ]
      ],
      "tip": "Không thu hoạch thành nguyên liệu rời nếu muốn dùng làm Dreamcrown! Dùng Xẻng (Shovel) đào nguyên cây Plump lên."
    },
    {
      "id": "strange",
      "name": "Strange Crop (Nông sản Kỳ Dị)",
      "badge": "Bước 2",
      "color": "#c084fc",
      "layoutDesc": "Trồng cây mục tiêu NẰM CẠNH một loại cây KHÁC HOÀN TOÀN (VD: Cà chua đặt cạnh Lúa hoặc Ớt).",
      "fertilizer": "Bón phân Quality Fertilizer vào ô của cây mục tiêu.",
      "grid": [
        [
          "Cà Chua",
          "Lúa",
          "Cà Chua"
        ],
        [
          "Lúa",
          "Cà Chua",
          "Lúa"
        ]
      ],
      "tip": "Đợi qua các chu kỳ sinh trưởng cho tới khi xuất hiện biến thể Strange. Dùng Xẻng giữ nguyên gốc cây."
    },
    {
      "id": "dreamcrown",
      "name": "Dreamcrown Crop (Vương Miện Giấc Mơ)",
      "badge": "Cấp Tối Thượng",
      "color": "#facc15",
      "layoutDesc": "Ghép 1 cây Plump + 1 cây Strange (cùng loại cây) đứng CẠNH NHAU (ngang hoặc dọc, KHÔNG chéo), rồi trồng thêm 2 hạt giống thường cùng loại thành hình vuông 2×2.",
      "fertilizer": "Bón Quality / QualityPro Fertilizer cho 2 hạt giống thường mới trồng và tưới nước đầy đủ.",
      "grid": [
        [
          "🌟 Plump",
          "🌱 Hạt thường"
        ],
        [
          "🔮 Strange",
          "🌱 Hạt thường"
        ]
      ],
      "tip": "Nếu reset ngày không ra Dreamcrown, CHỈ thu hoạch 2 cây thường rồi trồng lại 2 hạt thường + bón phân tiếp. Giữ nguyên cây Plump và Strange tại chỗ!"
    }
  ]
};
