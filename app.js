(() => {
  'use strict';

  // Fallback dữ liệu phòng trường hợp mở trực tiếp file index.html qua giao thức file:/// (bị chặn CORS fetch)
  const FALLBACK_DATA = {
    meta: { version: '1.0 (Community Verified)' },
    mechanics: [
      { id: 'same-species', icon: '🧬', title: 'Cùng loài mới lai được', desc: 'Chỉ các bông hoa CÙNG LOÀI đặt cạnh nhau mới có thể thụ phấn chéo (VD: Hướng dương + Hướng dương).' },
      { id: 'empty-tile', icon: '🌱', title: 'Bắt buộc chừa ô đất trống kế bên', desc: 'Xung quanh cặp hoa bố mẹ phải có ít nhất 1 ô đất trống để mầm hoa lai mới có chỗ mọc lên.' },
      { id: 'daily-cap', icon: '⏳', title: 'Giới hạn ~10 hoa mới / ngày / hành tinh', desc: 'Mỗi hành tinh chỉ mọc tối đa khoảng 10 bông hoa mới mỗi ngày. Tránh tưới quá nhiều hoa thường kẻo mất lượt hoa hiếm.' },
      { id: 'coop-water', icon: '💧', title: 'Tưới nước mỗi ngày & Co-op', desc: 'Tưới nước hàng ngày cho cây bố mẹ. Nhờ bạn bè sang tưới hộ sẽ tăng mạnh tỷ lệ đột biến.' },
      { id: 'plant-vs-pick', icon: '⛏️', title: "Phân biệt 'Plant' và 'Picked'", desc: "Dùng xẻng đào cả cây có chữ 'Plant' mới trồng lại để lai tiếp được. Hoa đã hái chỉ dùng nhuộm tóc hoặc chế đồ." }
    ],
    flowers: [],
    crops: []
  };

  let APP_DATA = null;
  let activeSpeciesFilter = 'all';
  let selectedFlower = null; // { speciesId, colorId }

  // Planner state (5x5)
  let plannerSpeciesId = 'sunflower';
  let plannerBrushColor = 'yellow'; // colorId or 'eraser'
  let grid = Array.from({ length: 5 }, () => Array(5).fill(null));

  async function loadData() {
    try {
      const res = await fetch('data.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      APP_DATA = await res.json();
    } catch (err) {
      // Nếu mở trực tiếp file:/// trên trình duyệt, dùng dữ liệu dự phòng từ data.js
      APP_DATA = window.PETIT_PLANET_DATA || FALLBACK_DATA;
    }
  }

  function initTabs() {
    const btns = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`tab-${btn.dataset.tab}`).classList.add('active');
      });
    });
  }

  // ========================
  // TAB 1: TRA CỨU LAI HOA
  // ========================
  function renderSpeciesChips() {
    const container = document.getElementById('species-chips');
    const chips = [
      { id: 'all', label: 'Tất cả loài' },
      ...APP_DATA.flowers.map((f) => ({ id: f.id, label: `${f.emoji} ${f.viName}` }))
    ];
    container.innerHTML = chips
      .map(
        (c) =>
          `<button class="chip ${activeSpeciesFilter === c.id ? 'active' : ''}" data-species="${c.id}">${c.label}</button>`
      )
      .join('');

    container.querySelectorAll('.chip').forEach((el) => {
      el.addEventListener('click', () => {
        activeSpeciesFilter = el.dataset.species;
        renderSpeciesChips();
        renderFlowerList();
      });
    });
  }

  function getTierClass(colorObj) {
    if (colorObj.base) return { cls: 'tier-base', label: `Màu gốc • 💰${colorObj.price || 5}` };
    const t = (colorObj.tier || 'Hybrid').toLowerCase();
    const p = colorObj.price ? ` • 💰${colorObj.price}` : '';
    if (t === 'stellar') return { cls: 'tier-stellar', label: `⭐ Stellar${p}` };
    if (t === 'rare') return { cls: 'tier-rare', label: `✨ Rare${p}` };
    return { cls: 'tier-hybrid', label: `🌸 Uncommon${p}` };
  }

  function renderFlowerList() {
    const listEl = document.getElementById('flower-list');
    const query = (document.getElementById('flower-search').value || '').trim().toLowerCase();

    if (!APP_DATA.flowers.length) {
      listEl.innerHTML = `
        <div class="species-card">
          <h3>⚠️ Chưa nạp được data.json</h3>
          <p style="color: var(--text-muted); font-size: 13px; margin-top: 6px;">
            Trình duyệt chặn đọc file <code>data.json</code> khi mở trực tiếp bằng đường dẫn <code>file:///</code>.<br/>
            Hãy chạy nhanh lệnh <code>python -m http.server 8080</code> trong thư mục web rồi mở <code>http://localhost:8080</code> (hoặc up lên GitHub Pages / Vercel).
          </p>
        </div>`;
      return;
    }

    const filtered = APP_DATA.flowers.filter((sp) => {
      if (activeSpeciesFilter !== 'all' && sp.id !== activeSpeciesFilter) return false;
      if (!query) return true;
      const matchSp = sp.name.toLowerCase().includes(query) || sp.viName.toLowerCase().includes(query);
      const matchColor = Object.values(sp.colors).some(
        (c) => c.name.toLowerCase().includes(query) || c.viName.toLowerCase().includes(query)
      );
      return matchSp || matchColor;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="species-card"><p style="color: var(--text-muted);">Không tìm thấy hoa hoặc màu phù hợp.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((sp) => {
        const colorCards = Object.entries(sp.colors)
          .map(([cid, c]) => {
            const tier = getTierClass(c);
            const isSel = selectedFlower && selectedFlower.speciesId === sp.id && selectedFlower.colorId === cid;
            const iconHtml = c.img
              ? `<img class="flower-icon" src="${c.img}" alt="${c.viName}" loading="lazy" />`
              : `<span class="swatch" style="background:${c.hex};"></span>`;
            return `
              <button class="color-item ${isSel ? 'selected' : ''}" data-species="${sp.id}" data-color="${cid}">
                ${iconHtml}
                <span class="color-meta">
                  <span class="color-name">${c.viName}</span>
                  <span class="color-sub">${c.name}</span>
                  <span class="tier-tag ${tier.cls}">${tier.label}</span>
                </span>
              </button>`;
          })
          .join('');

        const titleText = sp.viName.includes(sp.name) ? sp.viName : `${sp.viName} (${sp.name})`;
        return `
          <div class="species-card">
            <div class="species-header">
              <div class="species-title"><span>${sp.emoji}</span><span>${titleText}</span></div>
              <span class="galaxy-badge">${sp.galaxy}</span>
            </div>
            <div class="color-grid">${colorCards}</div>
          </div>`;
      })
      .join('');

    listEl.querySelectorAll('.color-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedFlower = { speciesId: btn.dataset.species, colorId: btn.dataset.color };
        renderFlowerList();
        renderBreedingTree();
      });
    });
  }

  function renderColorPill(species, colorId) {
    const c = species.colors[colorId];
    if (!c) return `<span>${colorId}</span>`;
    const dot = c.img
      ? `<img class="pill-icon" src="${c.img}" alt="${c.viName}" />`
      : `<span class="pill-dot" style="background:${c.hex}"></span>`;
    return `
      <span class="pill-color">
        ${dot}
        <span>${c.viName}</span>
      </span>`;
  }

  function collectSteps(species, targetColorId, visited = new Set()) {
    if (visited.has(targetColorId)) return [];
    visited.add(targetColorId);
    const recipe = species.recipes.find((r) => r.result === targetColorId);
    if (!recipe) return [];

    let steps = [];
    // Lấy công thức đầu tiên để truy ngược các bước tiền đề
    const firstPair = recipe.parents[0];
    if (firstPair) {
      for (const p of firstPair) {
        if (!species.colors[p]?.base) {
          steps = steps.concat(collectSteps(species, p, visited));
        }
      }
    }
    steps.push(recipe);
    return steps;
  }

  function renderBreedingTree() {
    const panel = document.getElementById('tree-panel');
    if (!selectedFlower) return;

    const sp = APP_DATA.flowers.find((f) => f.id === selectedFlower.speciesId);
    const col = sp?.colors[selectedFlower.colorId];
    if (!sp || !col) return;

    const tier = getTierClass(col);
    const headerIcon = col.img
      ? `<img class="flower-icon-lg" src="${col.img}" alt="${col.viName}" />`
      : `<span class="swatch" style="width:36px;height:36px;background:${col.hex};"></span>`;

    if (col.base) {
      panel.innerHTML = `
        <div class="tree-header">
          ${headerIcon}
          <div>
            <h3>${sp.emoji} ${col.viName} (${col.name})</h3>
            <span class="tier-tag ${tier.cls}">${tier.label}</span>
          </div>
        </div>
        <p style="font-size:13px;color:var(--text-muted);">
          Đây là <strong>màu gốc tự nhiên</strong> của loài ${sp.viName}. Bạn có thể mua hạt giống tại cửa hàng của Glenn hoặc tìm trong các chuyến thám hiểm Starsea (${sp.galaxy}).
        </p>`;
      return;
    }

    const steps = collectSteps(sp, selectedFlower.colorId);
    if (!steps.length) {
      panel.innerHTML = `
        <div class="tree-header">
          ${headerIcon}
          <div>
            <h3>${sp.emoji} ${col.viName} (${col.name})</h3>
            <span class="tier-tag ${tier.cls}">${tier.label}</span>
          </div>
        </div>
        <p style="font-size:13px;color:var(--text-muted);">
          ${col.note || 'Chưa có công thức cặp bố mẹ chính xác được xác nhận trong dữ liệu hiện tại.'}
        </p>`;
      return;
    }

    const stepsHtml = steps
      .map((step, idx) => {
        const formulas = step.parents
          .map(
            (pair) => `
            <div class="recipe-formula">
              ${renderColorPill(sp, pair[0])}
              <span>+</span>
              ${renderColorPill(sp, pair[1])}
              <span>→</span>
              ${renderColorPill(sp, step.result)}
            </div>`
          )
          .join('<div style="font-size:11px;color:var(--text-muted);margin:4px 0;">hoặc</div>');

        return `
          <div class="recipe-step">
            <div class="recipe-step-label">Bước ${idx + 1}</div>
            ${formulas}
          </div>`;
      })
      .join('');

    const finalStep = steps[steps.length - 1];
    const finalPair = finalStep.parents[0];
    const p1 = sp.colors[finalPair[0]];
    const p2 = sp.colors[finalPair[1]];

    const renderSampleCell = (colorObj, roleClass, fallbackLabel) => {
      if (!colorObj) {
        return `<div class="mini-sample-cell is-empty"><span>${fallbackLabel}</span></div>`;
      }
      const img = colorObj.img
        ? `<img src="${colorObj.img}" alt="${colorObj.viName}" />`
        : `<span class="swatch" style="width:22px;height:22px;background:${colorObj.hex};"></span>`;
      return `<div class="mini-sample-cell ${roleClass}">${img}<span>${fallbackLabel || colorObj.viName}</span></div>`;
    };

    const renderSampleGridCells = (mode) => {
      if (mode === 'pair') {
        // Đặt cặp sát nhau ở giữa: chỉ có ô (0,1) và (2,1) chạm cả 2 cây; các ô góc dễ bị nhân bản
        return `
          ${renderSampleCell(null, '', 'Ô trống')}
          ${renderSampleCell(col, 'is-result', '🌱 ' + col.viName)}
          ${renderSampleCell(null, '', 'Ô trống')}
          ${renderSampleCell(p1, 'is-parent', p1?.viName)}
          ${renderSampleCell(p2, 'is-parent', p2?.viName)}
          ${renderSampleCell(null, '', 'Ô trống')}
          ${renderSampleCell(null, '', 'Ô trống')}
          ${renderSampleCell(col, 'is-result', '🌱 ' + col.viName)}
          ${renderSampleCell(null, '', 'Ô trống')}
        `;
      }
      // Kiểu Xen Kẽ (Checkerboard X): cả 4 ô trống chữ thập đều chạm cả p1 và p2 (tính cả đường chéo)
      return `
        ${renderSampleCell(p1, 'is-parent', p1?.viName)}
        ${renderSampleCell(col, 'is-result', '🌱 ' + col.viName)}
        ${renderSampleCell(p2, 'is-parent', p2?.viName)}
        ${renderSampleCell(col, 'is-result', '🌱 ' + col.viName)}
        ${renderSampleCell(p2, 'is-parent', p2?.viName)}
        ${renderSampleCell(col, 'is-result', '🌱 ' + col.viName)}
        ${renderSampleCell(p2, 'is-parent', p2?.viName)}
        ${renderSampleCell(col, 'is-result', '🌱 ' + col.viName)}
        ${renderSampleCell(p1, 'is-parent', p1?.viName)}
      `;
    };

    const sampleGridHtml = `
      <div class="sample-layout-box">
        <div class="sample-layout-header">
          <h4>🟩 Ô đất mẫu (Tính cả 8 ô xung quanh &amp; ô chéo)</h4>
          <button type="button" class="btn-open-planner" id="btn-send-to-planner">Mở trong Giả Lập 5×5 →</button>
        </div>
        <div class="sample-toggle-row">
          <button type="button" class="sample-mode-btn active" data-mode="checker">♟️ Kiểu Xen Kẽ (Khuyên dùng)</button>
          <button type="button" class="sample-mode-btn" data-mode="pair">👯 Kiểu Đặt Cặp</button>
        </div>
        <div class="mini-sample-grid" id="mini-sample-grid">
          ${renderSampleGridCells('checker')}
        </div>
        <p id="sample-layout-caption" style="font-size:11px;color:var(--text-muted);margin-top:8px;text-align:center;">
          Xếp <strong>xen kẽ</strong> giúp cả 4 ô trống đều kề/chéo với cả <strong>${p1?.viName}</strong> &amp; <strong>${p2?.viName}</strong>, tối đa tỷ lệ mọc <strong>${col.viName}</strong> và tránh nhân bản nhầm.
        </p>
      </div>`;

    panel.innerHTML = `
      <div class="tree-header">
        ${headerIcon}
        <div>
          <h3>${sp.emoji} ${col.viName} (${col.name})</h3>
          <span class="tier-tag ${tier.cls}">${tier.label}</span>
        </div>
      </div>
      <div class="tree-steps">${stepsHtml}</div>
      ${sampleGridHtml}`;

    let currentSampleMode = 'checker';
    panel.querySelectorAll('.sample-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentSampleMode = btn.dataset.mode;
        panel.querySelectorAll('.sample-mode-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('mini-sample-grid').innerHTML = renderSampleGridCells(currentSampleMode);
        document.getElementById('sample-layout-caption').innerHTML =
          currentSampleMode === 'checker'
            ? `Xếp <strong>xen kẽ</strong> giúp cả 4 ô trống đều kề/chéo với cả <strong>${p1?.viName}</strong> &amp; <strong>${p2?.viName}</strong>, tối đa tỷ lệ mọc <strong>${col.viName}</strong> và tránh nhân bản nhầm.`
            : `Đặt <strong>${p1?.viName}</strong> + <strong>${p2?.viName}</strong> sát nhau: hoa lai mọc ở 2 ô trống chính giữa (các ô ngoài rìa chỉ chạm 1 cây dễ bị nhân bản).`;
      });
    });

    document.getElementById('btn-send-to-planner')?.addEventListener('click', () => {
      plannerSpeciesId = sp.id;
      const select = document.getElementById('planner-species');
      if (select) select.value = sp.id;
      plannerBrushColor = finalPair[0];
      grid = Array.from({ length: 5 }, () => Array(5).fill(null));
      if (currentSampleMode === 'checker') {
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 5; c++) {
            if ((r + c) % 2 === 0) {
              grid[r][c] = r % 2 === 0 ? finalPair[0] : finalPair[1];
            }
          }
        }
      } else {
        grid[1][1] = finalPair[0];
        grid[1][2] = finalPair[1];
        grid[3][1] = finalPair[0];
        grid[3][2] = finalPair[1];
      }
      renderPalette();
      renderGrid();
      document.querySelector('.tab-btn[data-tab="planner"]')?.click();
    });
  }

  // ========================
  // TAB 2: GIẢ LẬP Ô ĐẤT 5x5
  // ========================
  function initPlanner() {
    const select = document.getElementById('planner-species');
    if (!APP_DATA.flowers.length) return;

    select.innerHTML = APP_DATA.flowers
      .map((f) => `<option value="${f.id}">${f.emoji} ${f.viName} (${f.name})</option>`)
      .join('');
    plannerSpeciesId = APP_DATA.flowers[0].id;
    select.value = plannerSpeciesId;

    select.addEventListener('change', () => {
      plannerSpeciesId = select.value;
      const sp = APP_DATA.flowers.find((f) => f.id === plannerSpeciesId);
      plannerBrushColor = Object.keys(sp.colors)[0];
      grid = Array.from({ length: 5 }, () => Array(5).fill(null));
      renderPalette();
      renderGrid();
    });

    document.getElementById('preset-isolated').addEventListener('click', applyIsolatedPreset);
    document.getElementById('preset-checker').addEventListener('click', applyCheckerPreset);
    document.getElementById('preset-clear').addEventListener('click', () => {
      grid = Array.from({ length: 5 }, () => Array(5).fill(null));
      renderGrid();
    });

    renderPalette();
    applyIsolatedPreset();
  }

  function applyIsolatedPreset() {
    const sp = APP_DATA.flowers.find((f) => f.id === plannerSpeciesId);
    if (!sp) return;
    const firstRecipe = sp.recipes[0];
    const c1 = firstRecipe ? firstRecipe.parents[0][0] : Object.keys(sp.colors)[0];
    const c2 = firstRecipe ? firstRecipe.parents[0][1] : Object.keys(sp.colors)[1] || c1;

    grid = Array.from({ length: 5 }, () => Array(5).fill(null));
    // Cặp 1 ở hàng 1, cặp 2 ở hàng 3 — tách rời hoàn toàn để không lai chéo nhầm
    grid[1][1] = c1;
    grid[1][2] = c2;
    grid[3][1] = c1;
    grid[3][2] = c2;
    renderGrid();
  }

  function applyCheckerPreset() {
    const sp = APP_DATA.flowers.find((f) => f.id === plannerSpeciesId);
    if (!sp) return;
    const firstRecipe = sp.recipes[0];
    const c1 = firstRecipe ? firstRecipe.parents[0][0] : Object.keys(sp.colors)[0];
    const c2 = firstRecipe ? firstRecipe.parents[0][1] : Object.keys(sp.colors)[1] || c1;

    grid = Array.from({ length: 5 }, () => Array(5).fill(null));
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        if ((r + c) % 2 === 0) {
          grid[r][c] = r % 2 === 0 ? c1 : c2;
        }
      }
    }
    renderGrid();
  }

  function renderPalette() {
    const container = document.getElementById('color-palette');
    const sp = APP_DATA.flowers.find((f) => f.id === plannerSpeciesId);
    if (!sp) return;

    const items = Object.entries(sp.colors)
      .map(
        ([cid, c]) => `
        <button class="palette-btn ${plannerBrushColor === cid ? 'active' : ''}" data-brush="${cid}">
          ${c.img ? `<img class="pill-icon" src="${c.img}" alt="${c.viName}" />` : `<span class="swatch" style="width:18px;height:18px;background:${c.hex};"></span>`}
          <span>${c.viName}</span>
        </button>`
      )
      .join('');

    container.innerHTML = `
      ${items}
      <button class="palette-btn ${plannerBrushColor === 'eraser' ? 'active' : ''}" data-brush="eraser">
        <span>🧹</span>
        <span>Xóa ô đất</span>
      </button>`;

    container.querySelectorAll('.palette-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        plannerBrushColor = btn.dataset.brush;
        renderPalette();
      });
    });
  }

  function getNeighbors(r, c) {
    const dirs = [
      [-1, 0], [1, 0], [0, -1], [0, 1],
      [-1, -1], [-1, 1], [1, -1], [1, 1]
    ];
    const res = [];
    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;
      if (nr >= 0 && nr < 5 && nc >= 0 && nc < 5) {
        res.push({ r: nr, c: nc, val: grid[nr][nc] });
      }
    }
    return res;
  }

  function findPossibleOffspring(sp, neighborColors) {
    const results = new Set();
    for (let i = 0; i < neighborColors.length; i++) {
      for (let j = i + 1; j < neighborColors.length; j++) {
        const a = neighborColors[i];
        const b = neighborColors[j];
        for (const recipe of sp.recipes) {
          for (const pair of recipe.parents) {
            if ((pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a)) {
              results.add(sp.colors[recipe.result]?.viName || recipe.result);
            }
          }
        }
      }
    }
    return Array.from(results);
  }

  function renderGrid() {
    const gridEl = document.getElementById('garden-grid');
    const statsEl = document.getElementById('planner-stats');
    const sp = APP_DATA.flowers.find((f) => f.id === plannerSpeciesId);
    if (!sp) return;

    let plantedCount = 0;
    let spawnSlotCount = 0;
    let lonelyCount = 0;
    const allPossibleOffspring = new Set();

    let html = '';
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const cellVal = grid[r][c];
        const neighbors = getNeighbors(r, c).filter((n) => n.val !== null);

        if (cellVal) {
          plantedCount++;
          const col = sp.colors[cellVal];
          const isLonely = neighbors.length === 0;
          if (isLonely) lonelyCount++;
          const cellVisual = col?.img
            ? `<img class="cell-icon" src="${col.img}" alt="${col.viName}" />`
            : `<span class="cell-dot" style="background:${col?.hex || '#fff'};"></span>`;
          html += `
            <div class="soil-cell ${isLonely ? 'warn-alone' : ''}" data-r="${r}" data-c="${c}" title="${col?.viName || cellVal}${isLonely ? ' (Đứng lẻ một mình, dễ tự nhân bản)' : ''}">
              ${cellVisual}
              <span class="cell-label">${col?.viName || cellVal}</span>
            </div>`;
        } else {
          const neighborColors = neighbors.map((n) => n.val);
          const offspring = findPossibleOffspring(sp, neighborColors);
          if (offspring.length > 0) {
            spawnSlotCount++;
            offspring.forEach((o) => allPossibleOffspring.add(o));
          }
          html += `
            <div class="soil-cell ${offspring.length > 0 ? 'can-spawn' : ''}" data-r="${r}" data-c="${c}">
              ${
                offspring.length > 0
                  ? `<span class="spawn-badge">🌱 Ra:<br/>${offspring.slice(0, 2).join(', ')}</span>`
                  : `<span style="font-size:11px;color:#786554;">Trống</span>`
              }
            </div>`;
        }
      }
    }

    gridEl.innerHTML = html;
    gridEl.querySelectorAll('.soil-cell').forEach((cell) => {
      cell.addEventListener('click', () => {
        const r = Number(cell.dataset.r);
        const c = Number(cell.dataset.c);
        grid[r][c] = plannerBrushColor === 'eraser' ? null : plannerBrushColor;
        renderGrid();
      });
    });

    statsEl.innerHTML = `
      <div>🌱 Số cây đang trồng: <strong>${plantedCount}</strong></div>
      <div>✨ Ô trống có thể mọc hoa lai: <strong style="color:var(--green)">${spawnSlotCount}</strong></div>
      <div>🌸 Màu lai có thể nhận: <strong>${allPossibleOffspring.size ? Array.from(allPossibleOffspring).join(', ') : 'Chưa có cặp hợp lệ'}</strong></div>
      ${lonelyCount > 0 ? `<div style="color:var(--accent);">⚠️ Có ${lonelyCount} cây đứng lẻ (nên đặt cặp 2 cây sát nhau).</div>` : ''}
      ${spawnSlotCount > 10 ? `<div style="color:var(--danger);">⚠️ Vượt quá giới hạn ~10 hoa mọc mới/ngày của hành tinh.</div>` : ''}
    `;
  }

  // ========================
  // TAB 3 & 4: CROPS & MECHANICS
  // ========================
  let activeCropCat = 'all';
  let selectedCropId = 'tomato';

  function renderCrops() {
    const chipsEl = document.getElementById('crop-cat-chips');
    const catalogEl = document.getElementById('crop-catalog');
    const bannerEl = document.getElementById('crop-stages-banner');
    const el = document.getElementById('crops-container');

    const cropList = APP_DATA.cropList || [];
    const cats = [
      { id: 'all', label: 'Tất cả (17)' },
      { id: 'vegetable', label: '🥬 Rau Củ (8)' },
      { id: 'fruit', label: '🍓 Trái Cây (6)' },
      { id: 'grain', label: '🌾 Ngũ Cốc (3)' }
    ];

    if (chipsEl) {
      chipsEl.innerHTML = cats
        .map((c) => `<button class="chip ${activeCropCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`)
        .join('');
      chipsEl.querySelectorAll('.chip').forEach((b) => {
        b.addEventListener('click', () => {
          activeCropCat = b.dataset.cat;
          renderCrops();
        });
      });
    }

    const filtered = cropList.filter((c) => activeCropCat === 'all' || c.category === activeCropCat);
    if (catalogEl) {
      catalogEl.innerHTML = filtered
        .map(
          (c) => `
          <button class="crop-pick-btn ${selectedCropId === c.id ? 'active' : ''}" data-crop="${c.id}">
            <img src="${c.imgs.normal}" alt="${c.viName}" loading="lazy" />
            <span class="color-meta">
              <span class="color-name">${c.viName}</span>
              <span class="color-sub">${c.name}</span>
            </span>
          </button>`
        )
        .join('');
      catalogEl.querySelectorAll('.crop-pick-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedCropId = btn.dataset.crop;
          renderCrops();
        });
      });
    }

    const currentCrop = cropList.find((c) => c.id === selectedCropId) || cropList[0];
    const partnerCrop = cropList.find((c) => c.id !== currentCrop?.id) || currentCrop;

    if (bannerEl && currentCrop) {
      bannerEl.innerHTML = `
        <div class="stage-box">
          <img src="${currentCrop.imgs.normal}" alt="${currentCrop.viName}" />
          <div>
            <strong>${currentCrop.viName} Thường</strong>
            <span class="tier-tag tier-hybrid">Uncommon • 💰10</span>
          </div>
        </div>
        <div class="stage-box">
          <img src="${currentCrop.imgs.plump}" alt="Plump ${currentCrop.viName}" />
          <div>
            <strong>Plump (Khổng lồ)</strong>
            <span class="tier-tag tier-rare">Rare • 💰15</span>
          </div>
        </div>
        <div class="stage-box">
          <img src="${currentCrop.imgs.strange}" alt="Strange ${currentCrop.viName}" />
          <div>
            <strong>Strange (Kỳ dị)</strong>
            <span class="tier-tag tier-rare">Rare • 💰15</span>
          </div>
        </div>
        <div class="stage-box">
          <img src="${currentCrop.imgs.dreamcrown}" alt="Dreamcrown ${currentCrop.viName}" />
          <div>
            <strong>Dreamcrown</strong>
            <span class="tier-tag tier-stellar">⭐ Stellar • 💰30</span>
          </div>
        </div>`;
    }

    el.innerHTML = APP_DATA.crops
      .map((crop) => {
        let cardImg = crop.img;
        let gridData = crop.grid;
        if (currentCrop) {
          if (crop.id === 'plump') {
            cardImg = currentCrop.imgs.plump;
            gridData = [
              [currentCrop.viName, currentCrop.viName, currentCrop.viName],
              [currentCrop.viName, currentCrop.viName, currentCrop.viName]
            ];
          } else if (crop.id === 'strange') {
            cardImg = currentCrop.imgs.strange;
            gridData = [
              [currentCrop.viName, partnerCrop.viName, currentCrop.viName],
              [partnerCrop.viName, currentCrop.viName, partnerCrop.viName]
            ];
          } else if (crop.id === 'dreamcrown') {
            cardImg = currentCrop.imgs.dreamcrown;
            gridData = [
              [`🌟 Plump ${currentCrop.viName}`, `🌱 Hạt ${currentCrop.viName}`],
              [`🔮 Strange ${currentCrop.viName}`, `🌱 Hạt ${currentCrop.viName}`]
            ];
          }
        }
        const cols = gridData[0]?.length || 2;
        const cells = gridData
          .flat()
          .map((txt) => `<div class="mini-cell">${txt}</div>`)
          .join('');
        return `
          <article class="crop-card">
            <div class="crop-header-row">
              <div>
                <span class="crop-badge" style="background:${crop.color};">${crop.badge}</span>
                <h3>${crop.name}</h3>
              </div>
              ${cardImg ? `<img class="crop-icon" src="${cardImg}" alt="${crop.name}" />` : ''}
            </div>
            <p>${crop.layoutDesc}</p>
            <p><strong>Phân bón:</strong> ${crop.fertilizer}</p>
            <div class="mini-grid" style="grid-template-columns: repeat(${cols}, minmax(72px, 1fr));">
              ${cells}
            </div>
            <div class="crop-tip">💡 ${crop.tip}</div>
          </article>`;
      })
      .join('');
  }

  function renderMechanics() {
    const el = document.getElementById('mechanics-container');
    el.innerHTML = APP_DATA.mechanics
      .map(
        (m) => `
        <article class="mech-card">
          <div class="mech-icon">${m.icon}</div>
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
        </article>`
      )
      .join('');
  }

  async function boot() {
    initTabs();
    await loadData();
    if (APP_DATA?.meta?.version) {
      document.getElementById('data-version-pill').textContent = `Dữ liệu ${APP_DATA.meta.version}`;
    }
    renderSpeciesChips();
    renderFlowerList();
    initPlanner();
    renderCrops();
    renderMechanics();

    document.getElementById('flower-search').addEventListener('input', renderFlowerList);
  }

  boot();
})();
