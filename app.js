(() => {
  'use strict';

  const STORAGE_OWNED = 'pp_owned_items_v1';
  const STORAGE_THEME = 'pp_macos_theme_v1';

  let APP_DATA = null;
  let ownedSet = new Set();
  let activeSpeciesFilter = 'all';
  let selectedFlower = null;

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_OWNED) || '[]');
    if (Array.isArray(saved)) ownedSet = new Set(saved);
  } catch (e) {}

  function saveOwned() {
    try {
      localStorage.setItem(STORAGE_OWNED, JSON.stringify(Array.from(ownedSet)));
    } catch (e) {}
    updateCollectionSummary();
  }

  function toggleOwned(key) {
    if (ownedSet.has(key)) ownedSet.delete(key);
    else ownedSet.add(key);
    saveOwned();
  }

  function updateCollectionSummary() {
    const el = document.getElementById('collection-summary');
    if (el) el.textContent = `Đã sưu tầm: ${ownedSet.size}`;
  }

  async function loadData() {
    try {
      const res = await fetch('data.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      APP_DATA = await res.json();
    } catch (err) {
      APP_DATA = window.PETIT_PLANET_DATA || { flowers: [], crops: [], cropList: [], recipes: [], fish: [], bugs: [], islets: [], neighbors: [], furniture: [], clothing: [], doughGuide: [], mechanics: [] };
    }
  }

  function initTheme() {
    const btn = document.getElementById('theme-toggle-btn');
    const saved = localStorage.getItem(STORAGE_THEME) || 'dark';
    const apply = (mode) => {
      document.body.classList.toggle('theme-light', mode === 'light');
      document.body.classList.toggle('theme-dark', mode !== 'light');
      if (btn) btn.textContent = mode === 'light' ? 'Giao diện Tối' : 'Giao diện Sáng';
    };
    apply(saved);
    btn?.addEventListener('click', () => {
      const next = document.body.classList.contains('theme-light') ? 'dark' : 'light';
      localStorage.setItem(STORAGE_THEME, next);
      apply(next);
    });
  }

  function initSidebar() {
    const btns = document.querySelectorAll('.nav-item');
    const panels = document.querySelectorAll('.tab-panel');
    const crumb = document.getElementById('active-section-title');
    btns.forEach((btn) => {
      btn.addEventListener('click', () => {
        btns.forEach((b) => b.classList.remove('active'));
        panels.forEach((p) => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(`tab-${btn.dataset.tab}`)?.classList.add('active');
        if (crumb) crumb.textContent = btn.dataset.title || btn.textContent;
      });
    });
  }

  // ========================
  // TAB 1: LAI TẠO HOA
  // ========================
  function renderSpeciesChips() {
    const container = document.getElementById('species-chips');
    const chips = [
      { id: 'all', label: 'Tất cả loài' },
      ...APP_DATA.flowers.map((f) => ({ id: f.id, label: f.viName }))
    ];
    container.innerHTML = chips
      .map((c) => `<button class="chip ${activeSpeciesFilter === c.id ? 'active' : ''}" data-species="${c.id}">${c.label}</button>`)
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
    if (colorObj.base) return { cls: 'tier-base', label: `Màu gốc • ${colorObj.price || 5} Dough` };
    const t = (colorObj.tier || 'Hybrid').toLowerCase();
    const p = colorObj.price ? ` • ${colorObj.price} Dough` : '';
    if (t === 'stellar') return { cls: 'tier-stellar', label: `Stellar${p}` };
    if (t === 'rare') return { cls: 'tier-rare', label: `Rare${p}` };
    return { cls: 'tier-hybrid', label: `Uncommon${p}` };
  }

  function renderFlowerList() {
    const listEl = document.getElementById('flower-list');
    const query = (document.getElementById('flower-search').value || '').trim().toLowerCase();
    const missingOnly = document.getElementById('flower-missing-only')?.checked || false;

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
      listEl.innerHTML = `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy hoa phù hợp.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered
      .map((sp) => {
        const entries = Object.entries(sp.colors).filter(([cid]) => {
          const ownKey = `flower:${sp.id}:${cid}`;
          return !missingOnly || !ownedSet.has(ownKey);
        });
        if (!entries.length) return '';

        const colorCards = entries
          .map(([cid, c]) => {
            const tier = getTierClass(c);
            const ownKey = `flower:${sp.id}:${cid}`;
            const isOwned = ownedSet.has(ownKey);
            const isSel = selectedFlower && selectedFlower.speciesId === sp.id && selectedFlower.colorId === cid;
            const iconHtml = c.img
              ? `<img class="flower-icon" src="${c.img}" alt="${c.viName}" loading="lazy" />`
              : `<span class="swatch" style="background:${c.hex};"></span>`;
            const rec = !c.base ? sp.recipes.find((r) => r.result === cid) : null;
            const verifyHtml = rec
              ? rec.status === 'pending'
                ? `<span class="verify-badge verify-pending">Cần kiểm chứng</span>`
                : `<span class="verify-badge verify-ok">Đã xác nhận</span>`
              : '';
            return `
              <div class="color-item ${isSel ? 'selected' : ''} ${isOwned ? 'owned' : ''}" data-species="${sp.id}" data-color="${cid}">
                ${iconHtml}
                <span class="color-meta">
                  <span class="color-name">${c.viName}</span>
                  <span class="color-sub">${c.name}</span>
                  <span class="tier-tag ${tier.cls}">${tier.label}</span>
                  ${verifyHtml}
                  <button type="button" class="own-mini-btn ${isOwned ? 'active' : ''}" data-own-key="${ownKey}">${isOwned ? 'Đã có' : '+ Đánh dấu'}</button>
                </span>
              </div>`;
          })
          .join('');

        const titleText = sp.viName.includes(sp.name) ? sp.viName : `${sp.viName} (${sp.name})`;
        return `
          <div class="species-card">
            <div class="species-header">
              <div class="species-title">${titleText}</div>
              <span class="galaxy-badge">${sp.galaxy}</span>
            </div>
            <div class="color-grid">${colorCards}</div>
          </div>`;
      })
      .join('') || `<div class="species-card"><p style="color:var(--text-muted);">Bạn đã sưu tầm hết các màu hoa đang lọc.</p></div>`;

    listEl.querySelectorAll('.own-mini-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleOwned(btn.dataset.ownKey);
        renderFlowerList();
      });
    });

    listEl.querySelectorAll('.color-item').forEach((card) => {
      card.addEventListener('click', () => {
        selectedFlower = { speciesId: card.dataset.species, colorId: card.dataset.color };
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
    return `<span class="pill-color">${dot}<span>${c.viName}</span></span>`;
  }

  function collectSteps(species, targetColorId, visited = new Set()) {
    if (visited.has(targetColorId)) return [];
    visited.add(targetColorId);
    const recipe = species.recipes.find((r) => r.result === targetColorId);
    if (!recipe) return [];
    let steps = [];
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
        <div class="tree-header">${headerIcon}<div><h3>${col.viName} (${col.name})</h3><span class="tier-tag ${tier.cls}">${tier.label}</span></div></div>
        <p style="font-size:13px;color:var(--text-muted);">Đây là <strong>màu gốc tự nhiên</strong> của loài ${sp.viName}. Mua hạt giống tại cửa hàng của Glenn hoặc tìm trong chuyến thám hiểm Starsea (${sp.galaxy}).</p>`;
      return;
    }

    const steps = collectSteps(sp, selectedFlower.colorId);
    if (!steps.length) {
      panel.innerHTML = `
        <div class="tree-header">${headerIcon}<div><h3>${col.viName} (${col.name})</h3><span class="tier-tag ${tier.cls}">${tier.label}</span></div></div>
        <p style="font-size:13px;color:var(--text-muted);">${col.note || 'Chưa có công thức xác nhận.'}</p>`;
      return;
    }

    const stepsHtml = steps
      .map((step, idx) => {
        const formulas = step.parents
          .map(
            (pair) => `
            <div class="recipe-formula">
              ${renderColorPill(sp, pair[0])}<span>+</span>${renderColorPill(sp, pair[1])}<span>→</span>${renderColorPill(sp, step.result)}
            </div>`
          )
          .join('<div style="font-size:11px;color:var(--text-muted);margin:4px 0;">hoặc</div>');
        const statusBadge =
          step.status === 'pending'
            ? `<span class="verify-badge verify-pending" style="margin-left:8px;">Cần kiểm chứng</span>`
            : `<span class="verify-badge verify-ok" style="margin-left:8px;">Đã xác nhận (Đa nguồn)</span>`;
        return `
          <div class="recipe-step">
            <div class="recipe-step-label">Bước ${idx + 1} ${statusBadge}</div>
            ${formulas}
            ${step.note ? `<div class="recipe-note">Lưu ý: ${step.note}</div>` : ''}
          </div>`;
      })
      .join('');

    const finalPair = steps[steps.length - 1].parents[0];
    const p1 = sp.colors[finalPair[0]];
    const p2 = sp.colors[finalPair[1]];

    const cell = (cObj, cls, lbl) => {
      if (!cObj) return `<div class="mini-sample-cell is-empty"><span>${lbl}</span></div>`;
      const img = cObj.img ? `<img src="${cObj.img}" alt="${cObj.viName}" />` : `<span class="swatch" style="width:20px;height:20px;background:${cObj.hex};"></span>`;
      return `<div class="mini-sample-cell ${cls}">${img}<span>${lbl || cObj.viName}</span></div>`;
    };

    const gridCells = (mode) =>
      mode === 'pair'
        ? cell(null, '', 'Trống') + cell(col, 'is-result', col.viName) + cell(null, '', 'Trống') +
          cell(p1, 'is-parent', p1?.viName) + cell(p2, 'is-parent', p2?.viName) + cell(null, '', 'Trống') +
          cell(null, '', 'Trống') + cell(col, 'is-result', col.viName) + cell(null, '', 'Trống')
        : cell(p1, 'is-parent', p1?.viName) + cell(col, 'is-result', col.viName) + cell(p1, 'is-parent', p1?.viName) +
          cell(col, 'is-result', col.viName) + cell(p2, 'is-parent', p2?.viName) + cell(col, 'is-result', col.viName) +
          cell(p1, 'is-parent', p1?.viName) + cell(col, 'is-result', col.viName) + cell(p1, 'is-parent', p1?.viName);

    panel.innerHTML = `
      <div class="tree-header">${headerIcon}<div><h3>${col.viName} (${col.name})</h3><span class="tier-tag ${tier.cls}">${tier.label}</span></div></div>
      <div class="tree-steps">${stepsHtml}</div>
      <div class="sample-layout-box">
        <div class="sample-layout-header"><h4>Ô đất mẫu (Tính cả 8 ô xung quanh &amp; ô chéo)</h4></div>
        <div class="sample-toggle-row">
          <button type="button" class="sample-mode-btn active" data-mode="checker">Kiểu Xen Kẽ (Khuyên dùng)</button>
          <button type="button" class="sample-mode-btn" data-mode="pair">Kiểu Đặt Cặp</button>
        </div>
        <div class="mini-sample-grid" id="mini-sample-grid">${gridCells('checker')}</div>
      </div>`;

    panel.querySelectorAll('.sample-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        panel.querySelectorAll('.sample-mode-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById('mini-sample-grid').innerHTML = gridCells(btn.dataset.mode);
      });
    });
  }

  // ========================
  // TAB 2: ĐỘT BIẾN NÔNG SẢN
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
      { id: 'all', label: `Tất cả (${cropList.length})` },
      { id: 'vegetable', label: 'Rau Củ (8)' },
      { id: 'fruit', label: 'Trái Cây (6)' },
      { id: 'grain', label: 'Ngũ Cốc (3)' }
    ];
    chipsEl.innerHTML = cats.map((c) => `<button class="chip ${activeCropCat === c.id ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`).join('');
    chipsEl.querySelectorAll('.chip').forEach((b) =>
      b.addEventListener('click', () => {
        activeCropCat = b.dataset.cat;
        renderCrops();
      })
    );

    const filtered = cropList.filter((c) => activeCropCat === 'all' || c.category === activeCropCat);
    catalogEl.innerHTML = filtered
      .map(
        (c) => `
        <button class="crop-pick-btn ${selectedCropId === c.id ? 'active' : ''}" data-crop="${c.id}">
          <img src="${c.imgs.normal}" alt="${c.viName}" loading="lazy" />
          <span class="color-meta"><span class="color-name">${c.viName}</span><span class="color-sub">${c.name}</span></span>
        </button>`
      )
      .join('');
    catalogEl.querySelectorAll('.crop-pick-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        selectedCropId = btn.dataset.crop;
        renderCrops();
      })
    );

    const cur = cropList.find((c) => c.id === selectedCropId) || cropList[0];
    const partner = cropList.find((c) => c.id !== cur?.id) || cur;
    if (bannerEl && cur) {
      bannerEl.innerHTML = `
        <div class="stage-box"><img src="${cur.imgs.normal}" /><div><strong>${cur.viName} Thường</strong><span class="tier-tag tier-hybrid">Uncommon • 10 Dough</span></div></div>
        <div class="stage-box"><img src="${cur.imgs.plump}" /><div><strong>Plump (Khổng lồ)</strong><span class="tier-tag tier-rare">Rare • 15 Dough</span></div></div>
        <div class="stage-box"><img src="${cur.imgs.strange}" /><div><strong>Strange (Kỳ dị)</strong><span class="tier-tag tier-rare">Rare • 15 Dough</span></div></div>
        <div class="stage-box"><img src="${cur.imgs.dreamcrown}" /><div><strong>Dreamcrown</strong><span class="tier-tag tier-stellar">Stellar • 30 Dough</span></div></div>`;
    }

    el.innerHTML = APP_DATA.crops
      .map((crop) => {
        let cardImg = crop.img;
        let gridData = crop.grid.map((r) => r.map((txt) => ({ label: txt, img: '' })));
        if (cur) {
          if (crop.id === 'plump') {
            cardImg = cur.imgs.plump;
            gridData = [[{ label: cur.viName, img: cur.imgs.normal }, { label: cur.viName, img: cur.imgs.normal }, { label: cur.viName, img: cur.imgs.normal }], [{ label: cur.viName, img: cur.imgs.normal }, { label: cur.viName, img: cur.imgs.normal }, { label: cur.viName, img: cur.imgs.normal }]];
          } else if (crop.id === 'strange') {
            cardImg = cur.imgs.strange;
            gridData = [[{ label: cur.viName, img: cur.imgs.normal }, { label: partner.viName, img: partner.imgs.normal }, { label: cur.viName, img: cur.imgs.normal }], [{ label: partner.viName, img: partner.imgs.normal }, { label: cur.viName, img: cur.imgs.normal }, { label: partner.viName, img: partner.imgs.normal }]];
          } else if (crop.id === 'dreamcrown') {
            cardImg = cur.imgs.dreamcrown;
            gridData = [[{ label: 'Plump', img: cur.imgs.plump }, { label: 'Hạt thường', img: cur.imgs.normal }], [{ label: 'Strange', img: cur.imgs.strange }, { label: 'Hạt thường', img: cur.imgs.normal }]];
          }
        }
        const cols = gridData[0]?.length || 2;
        const cells = gridData.flat().map((c) => `<div class="mini-cell">${c.img ? `<img src="${c.img}" />` : ''}<span>${c.label}</span></div>`).join('');
        return `
          <article class="crop-card">
            <div class="crop-header-row">
              <div><span class="crop-badge" style="background:${crop.color};">${crop.badge}</span><h3>${crop.name}</h3></div>
              ${cardImg ? `<img class="crop-icon" src="${cardImg}" />` : ''}
            </div>
            <p>${crop.layoutDesc}</p>
            <p><strong>Phân bón:</strong> ${crop.fertilizer}</p>
            <div class="mini-grid" style="grid-template-columns: repeat(${cols}, minmax(72px, 1fr));">${cells}</div>
            <div class="crop-tip">${crop.tip}</div>
          </article>`;
      })
      .join('');

    renderLayout65(cropList);
  }

  function renderLayout65(cropList) {
    const box = document.getElementById('layout-65-container');
    if (!box) return;
    const byId = Object.fromEntries((cropList || []).map((c) => [c.id, c]));
    const my9 = ['tomato', 'rice', 'wheat', 'carrot', 'pineapple', 'potato', 'melon', 'pepper', 'corn'];
    const strangeGrid = [
      ['tomato', 'carrot', 'pepper', 'potato', 'corn', 'wheat'],
      ['rice', 'pineapple', 'melon', 'tomato', 'carrot', 'pepper'],
      ['wheat', 'potato', 'corn', 'rice', 'pineapple', 'melon'],
      ['tomato', 'carrot', 'pepper', 'potato', 'corn', 'wheat'],
      ['rice', 'pineapple', 'melon', 'tomato', 'carrot', null],
    ];

    const seedCounts = {};
    my9.forEach((id) => { seedCounts[id] = 4; });
    strangeGrid.flat().forEach((id) => { if (id) seedCounts[id] = (seedCounts[id] || 0) + 1; });

    const plumpHtml = my9.map((id) => {
      const c = byId[id] || { viName: id, imgs: { normal: '' } };
      const cells = Array.from({ length: 4 }, () => `
        <div class="l65-cell l65-plump">
          ${c.imgs?.normal ? `<img src="${c.imgs.normal}" alt="${c.viName}" loading="lazy" />` : ''}
          <span>${c.viName}</span>
        </div>`).join('');
      return `
        <div class="l65-cluster">
          <div class="l65-cluster-title">${c.viName} (2×2 = 4 ô)</div>
          <div class="l65-grid-2x2">${cells}</div>
        </div>`;
    }).join('');

    const strangeHtml = strangeGrid.flat().map((id) => {
      if (!id) {
        return `<div class="l65-cell l65-empty"><span>Ô trống</span></div>`;
      }
      const c = byId[id] || { viName: id, imgs: { normal: '' } };
      return `
        <div class="l65-cell l65-strange">
          ${c.imgs?.normal ? `<img src="${c.imgs.normal}" alt="${c.viName}" loading="lazy" />` : ''}
          <span>${c.viName}</span>
        </div>`;
    }).join('');

    const summaryHtml = my9.map((id) => {
      const c = byId[id] || { viName: id, imgs: { normal: '' } };
      return `<span class="l65-seed-pill">${c.imgs?.normal ? `<img src="${c.imgs.normal}" />` : ''}${c.viName}: <strong>${seedCounts[id]} hạt</strong></span>`;
    }).join('');

    // Sơ đồ 75 ô chuẩn từ ed.obb (CropConstantCfgTable=75, CropGradeCfgTable 8 hướng): 36 Plump (4 cụm 3×3) + 39 Strange (5×8 bỏ 1 góc)
    const map75 = { A: 'pepper', B: 'rice', C: 'wheat', D: 'dragon-fruit' };
    const plumpClusters75 = ['A', 'B', 'C', 'D'].map((code) => {
      const id = map75[code];
      const crop = byId[id] || { viName: id, imgs: { normal: '' } };
      const cells = Array.from({ length: 9 }, () => `
        <div class="l65-cell l75-plump" title="${crop.viName} — Mập Mạp (Plump)">
          ${crop.imgs?.normal ? `<img src="${crop.imgs.normal}" alt="${crop.viName}" loading="lazy" />` : ''}
          <span>${crop.viName}</span>
        </div>`).join('');
      return `
        <div class="l65-cluster">
          <div class="l65-cluster-title">${crop.viName} (3×3 = 9 ô)</div>
          <div class="l65-grid-2x2" style="grid-template-columns:repeat(3,minmax(0,1fr));">${cells}</div>
        </div>`;
    }).join('');

    const strangeGrid75 = [
      ['A', 'B', 'A', 'B', 'A', 'B', 'A', 'B'],
      ['C', 'D', 'C', 'D', 'C', 'D', 'C', 'D'],
      ['A', 'B', 'A', 'B', 'A', 'B', 'A', 'B'],
      ['C', 'D', 'C', 'D', 'C', 'D', 'C', 'D'],
      ['A', 'B', 'A', 'B', 'A', 'B', 'A', null],
    ];
    const counts75 = { pepper: 9, rice: 9, wheat: 9, 'dragon-fruit': 9 };
    const strangeHtml75 = strangeGrid75.flatMap((row, r) => row.map((code, c) => {
      if (!code) return `<div class="l65-cell l65-empty l75-cell"><span>Ô trống</span></div>`;
      const id = map75[code];
      counts75[id] += 1;
      const crop = byId[id] || { viName: id, imgs: { normal: '' } };
      return `
        <div class="l65-cell l75-cell l75-strange" title="Hàng ${r + 1}, Cột ${c + 1} — Kỳ Dị (Strange: 0 chạm cùng loài 8 hướng)">
          ${crop.imgs?.normal ? `<img src="${crop.imgs.normal}" alt="${crop.viName}" loading="lazy" />` : ''}
          <span>${crop.viName}</span>
        </div>`;
    })).join('');
    const summary75Html = Object.entries(counts75).map(([id, count]) => {
      const c = byId[id] || { viName: id, imgs: { normal: '' } };
      return `<span class="l65-seed-pill">${c.imgs?.normal ? `<img src="${c.imgs.normal}" />` : ''}${c.viName}: <strong>${count} hạt</strong></span>`;
    }).join('');

    box.innerHTML = `
      <div class="crop-card l65-wrapper">
        <div class="l65-mode-tabs">
          <button type="button" class="l65-mode-btn" data-layout-mode="65">Sơ Đồ 65 Ô (9 Loại)</button>
          <button type="button" class="l65-mode-btn active" data-layout-mode="75">Sơ Đồ 75 Ô (Chuẩn 2 Khu 8 Hướng)</button>
        </div>

        <div id="layout-pane-65" style="display:none;">
          <div class="crop-header-row">
            <div>
              <span class="crop-badge" style="background:#10b981;">Giới hạn 65 ô • 9 loại cây</span>
              <h3>Sơ Đồ Vườn 65 Ô Chuẩn (Cày Song Song Plump + Quả Kì Dị)</h3>
            </div>
          </div>
          <p>Chia làm 2 khu tách nhau ít nhất 1 bước đi (khoảng trống đi lại không tính vào giới hạn 65 ô): <strong>36 ô Plump</strong> (9 cụm 2×2 riêng biệt) + <strong>29 ô Kì Dị</strong> (lưới bàn cờ 5×6 bỏ 1 góc, không cây nào chạm cùng loại) = <strong>65 ô vừa khít</strong>.</p>
          <div class="l65-seed-bar">${summaryHtml}</div>
          <div class="l65-boards">
            <div class="l65-zone">
              <h4>Khu 1: 9 Cụm 2×2 Cày Plump (36 ô)</h4>
              <p class="l65-sub">Mỗi cụm cách nhau tối thiểu 1 ô đất trống. Bắt sâu bằng vợt &amp; tưới mỗi ngày.</p>
              <div class="l65-clusters-wrap">${plumpHtml}</div>
            </div>
            <div class="l65-zone">
              <h4>Khu 2: Bãi Bàn Cờ Cày Quả Kì Dị / Strange (29 ô)</h4>
              <p class="l65-sub">Xếp liền nhau không cần chừa trống, bảo đảm không có 2 ô cùng loại kề ngang/dọc.</p>
              <div class="l65-grid-strange">${strangeHtml}</div>
            </div>
          </div>
        </div>

        <div id="layout-pane-75">
          <div class="crop-header-row">
            <div>
              <span class="crop-badge" style="background:#38bdf8;color:#0b1324;">Giới hạn 75 ô • Chuẩn CropGradeCfgTable</span>
              <h3>Sơ Đồ Ruộng 75 Ô Chuẩn — Tối Đa Mập Mạp (36) + Kỳ Dị (39)</h3>
            </div>
          </div>
          <p>Tách 2 khu cách nhau ít nhất 1 ô đất trống (không cuốc, không tính vào giới hạn 75 ô): <strong>36 ô Mập Mạp / Plump</strong> (4 cụm 3×3 riêng biệt, tâm đạt 8 cây cùng loài) + <strong>39 ô Kỳ Dị / Strange</strong> (lưới 5×8 bỏ 1 góc lặp 2×2, <strong>0 ô chạm cùng loài ở cả 8 hướng</strong>) = <strong>75 ô vừa khít</strong>.</p>
          <div class="l65-seed-bar">${summary75Html}</div>
          <div class="l65-boards">
            <div class="l65-zone">
              <h4>Khu 1: 4 Cụm 3×3 Cày Mập Mạp / Plump (36 ô)</h4>
              <p class="l65-sub">Mỗi cụm cách nhau tối thiểu 1 ô trống để không chạm cây khác loài.</p>
              <div class="l65-clusters-wrap">${plumpClusters75}</div>
            </div>
            <div class="l65-zone">
              <h4>Khu 2: Lưới 5×8 Bỏ Góc Cày Kỳ Dị / Strange (39 ô)</h4>
              <p class="l65-sub">Xếp chu kỳ 2×2 (4 loại). Mọi ô bên trong chạm đủ 8 cây khác loài, 0 chạm cùng loài.</p>
              <div class="l65-grid-strange" style="grid-template-columns:repeat(8,minmax(0,1fr));">${strangeHtml75}</div>
            </div>
          </div>
        </div>
      </div>`;

    const pane65 = box.querySelector('#layout-pane-65');
    const pane75 = box.querySelector('#layout-pane-75');
    box.querySelectorAll('.l65-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        box.querySelectorAll('.l65-mode-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.getAttribute('data-layout-mode');
        if (pane65 && pane75) {
          pane65.style.display = mode === '65' ? '' : 'none';
          pane75.style.display = mode === '75' ? '' : 'none';
        }
      });
    });
  }

  // ========================
  // TAB 3: NẤU ĂN
  // ========================
  let recipeFilter = 'all';

  function renderRecipes() {
    const chipsEl = document.getElementById('recipe-filter-chips');
    const gridEl = document.getElementById('recipes-grid');
    if (!chipsEl || !gridEl) return;

    const list = APP_DATA.recipes || [];
    const filters = [
      { id: 'all', label: `Tất cả (${list.length})` },
      { id: 'Cooking Pot', label: 'Cooking Pot' },
      { id: 'Oven', label: 'Oven' },
      { id: 'Blender', label: 'Blender' },
      { id: 'effect', label: 'Có Hiệu Ứng' },
      { id: 'loved', label: 'Món Yêu Thích' }
    ];
    chipsEl.innerHTML = filters.map((f) => `<button class="chip ${recipeFilter === f.id ? 'active' : ''}" data-rf="${f.id}">${f.label}</button>`).join('');
    chipsEl.querySelectorAll('.chip').forEach((b) =>
      b.addEventListener('click', () => {
        recipeFilter = b.dataset.rf;
        renderRecipes();
      })
    );

    const q = (document.getElementById('recipe-search')?.value || '').trim().toLowerCase();
    const filtered = list
      .filter((r) => {
        if ((recipeFilter === 'Cooking Pot' || recipeFilter === 'Oven' || recipeFilter === 'Blender') && r.station !== recipeFilter) return false;
        if (recipeFilter === 'effect' && !r.effect) return false;
        if (recipeFilter === 'loved' && !r.lovedBy) return false;
        if (!q) return true;
        return r.name.toLowerCase().includes(q) || (r.viName || '').toLowerCase().includes(q) || r.ingredients.toLowerCase().includes(q) || (r.effect || '').toLowerCase().includes(q);
      })
      .sort((a, b) => (b.strength || 0) - (a.strength || 0));

    gridEl.innerHTML = filtered.length
      ? filtered
          .map(
            (r) => `
          <article class="entry-card">
            <div class="entry-top">
              <div class="entry-top-main">
                ${r.img ? `<img class="entry-icon" src="${r.img}" alt="${r.name}" loading="lazy" />` : ''}
                <div>
                  <div class="entry-title">${r.viName || r.name}</div>
                  <div class="entry-sub">${r.viName ? `${r.name} • ` : ''}${r.type} • ${r.station}</div>
                </div>
              </div>
            </div>
            <div class="entry-tags">
              <span class="entry-tag highlight">Stamina +${r.strength}</span>
              ${r.effect ? `<span class="entry-tag effect">${r.effect}</span>` : ''}
              ${r.lovedBy ? `<span class="entry-tag rare">Thích: ${r.lovedBy}</span>` : ''}
            </div>
            <div class="entry-detail"><strong>Nguyên liệu:</strong> ${r.ingredients}</div>
          </article>`
          )
          .join('')
      : `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy công thức phù hợp.</p></div>`;
  }

  // ========================
  // TAB 4: CÁ & SINH VẬT (317)
  // ========================
  let creatureFilter = 'all';
  let creatureLocFilter = 'all';

  function matchesGalaxy(c, sel, strict) {
    if (sel === 'all') return true;
    const g = (c.galaxy || '').toLowerCase();
    const isCommon = g.includes('chung') || ['biển', 'bờ biển', 'nước ngọt', 'hang động', 'núi'].includes(g);
    if (sel === 'Tiểu đảo Starsea') return g.includes('starsea') || g.includes('islet') || (!strict && isCommon);
    if (sel === 'Season of Snowfall') return g.includes('snowfall') || (!strict && isCommon);
    if (g.includes(sel.toLowerCase())) return true;
    return !strict && isCommon;
  }

  function renderCreatures() {
    const chipsEl = document.getElementById('creature-filter-chips');
    const locChipsEl = document.getElementById('creature-loc-chips');
    const gridEl = document.getElementById('creatures-grid');
    if (!chipsEl || !gridEl) return;

    const all = [...(APP_DATA.fish || []), ...(APP_DATA.bugs || [])];
    const filters = [
      { id: 'all', label: `Tất cả (${all.length})` },
      { id: 'fish', label: `Cá (${(APP_DATA.fish || []).length})` },
      { id: 'bug', label: `Côn Trùng & Bờ Biển (${(APP_DATA.bugs || []).length})` },
      { id: 'high', label: 'Giá Cao (>= 150 Dough)' }
    ];
    chipsEl.innerHTML = filters.map((f) => `<button class="chip ${creatureFilter === f.id ? 'active' : ''}" data-cf="${f.id}">${f.label}</button>`).join('');
    chipsEl.querySelectorAll('.chip').forEach((b) =>
      b.addEventListener('click', () => {
        creatureFilter = b.dataset.cf;
        renderCreatures();
      })
    );

    const locFilters = [
      { id: 'all', label: 'Mọi vị trí' },
      { id: 'sea', label: 'Biển' },
      { id: 'river', label: 'Sông' },
      { id: 'lowland_lake', label: 'Hồ thấp' },
      { id: 'mountain_lake', label: 'Hồ trên núi' },
      { id: 'shore', label: 'Bờ biển / Bãi cát' },
      { id: 'air_flower', label: 'Bay / Gần hoa' },
      { id: 'tree_ground', label: 'Thân cây / Mặt đất' },
      { id: 'grass_flower', label: 'Đồng cỏ / Vườn' },
      { id: 'cave', label: 'Trong hang' }
    ];
    locChipsEl.innerHTML = locFilters.map((lf) => `<button class="chip ${creatureLocFilter === lf.id ? 'active' : ''}" data-lf="${lf.id}">${lf.label}</button>`).join('');
    locChipsEl.querySelectorAll('.chip').forEach((b) =>
      b.addEventListener('click', () => {
        creatureLocFilter = b.dataset.lf;
        renderCreatures();
      })
    );

    const selGalaxy = document.getElementById('cf-galaxy')?.value || 'all';
    const selTime = document.getElementById('cf-time')?.value || 'all';
    const selWeather = document.getElementById('cf-weather')?.value || 'all';
    const selSeason = document.getElementById('cf-season')?.value || 'all';
    const selSize = document.getElementById('cf-size')?.value || 'all';
    const strict = document.getElementById('cf-strict')?.checked || false;
    const missingOnly = document.getElementById('cf-missing-only')?.checked || false;
    const q = (document.getElementById('creature-search')?.value || '').trim().toLowerCase();

    const filtered = all
      .filter((c) => {
        const ownKey = `critter:${c.name}`;
        if (missingOnly && ownedSet.has(ownKey)) return false;
        if (creatureFilter === 'fish' && c.group !== 'fish') return false;
        if (creatureFilter === 'bug' && c.group !== 'bug') return false;
        if (creatureFilter === 'high' && (c.price || 0) < 150) return false;
        if (creatureLocFilter !== 'all' && c.locCat !== creatureLocFilter) return false;
        if (!matchesGalaxy(c, selGalaxy, strict)) return false;
        if (selTime !== 'all' && c.time !== selTime && (strict || c.time !== 'Any time')) return false;
        if (selWeather !== 'all' && c.weather !== selWeather && (strict || selWeather === 'Any Weather' || c.weather !== 'Any Weather')) return false;
        if (selSeason !== 'all' && !c.season.includes(selSeason) && (strict || c.season !== 'Year-Round')) return false;
        if (selSize !== 'all' && (c.shadowType || c.sizeTier) !== selSize) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          (c.viName || '').toLowerCase().includes(q) ||
          c.type.toLowerCase().includes(q) ||
          (c.location || '').toLowerCase().includes(q) ||
          (c.distribution || '').toLowerCase().includes(q) ||
          (c.islets || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.price || 0) - (a.price || 0));

    const countEl = document.getElementById('cf-result-count');
    if (countEl) countEl.textContent = `Tìm thấy ${filtered.length} loài`;

    gridEl.innerHTML = filtered.length
      ? filtered
          .map((c) => {
            const ownKey = `critter:${c.name}`;
            const isOwned = ownedSet.has(ownKey);
            return `
            <article class="entry-card ${isOwned ? 'owned' : ''}">
              <div class="entry-top">
                <div class="entry-top-main">
                  ${c.img ? `<img class="entry-icon" src="${c.img}" alt="${c.name}" loading="lazy" />` : ''}
                  <div>
                    <div class="entry-title">${c.viName || c.name}</div>
                    <div class="entry-sub">${c.viName ? `${c.name} • ` : ''}${c.type}</div>
                  </div>
                </div>
                <button type="button" class="own-btn ${isOwned ? 'active' : ''}" data-own-key="${ownKey}">${isOwned ? 'Đã bắt' : '+ Bắt'}</button>
              </div>
              <div class="entry-tags">
                <span class="entry-tag highlight">Giá max: ${c.price} Dough</span>
                ${(() => {
                  const st = c.shadowType;
                  if (!st && !c.sizeLabel) return '';
                  const wMap = { small: 12, medium: 16, big: 20, special: 22 };
                  const w = wMap[st] || 15;
                  const h = Math.round(w * 0.55);
                  const fill = st === 'special' ? '#f59e0b' : 'currentColor';
                  const svg = `<svg width="${w}" height="${h}" viewBox="0 0 24 12" style="vertical-align:-2px;margin-right:4px;opacity:.9" aria-hidden="true"><path fill="${fill}" d="M16 6c0 3.2-3.8 5.2-8.2 5.2-3 0-5.4-1.2-6.8-2.6L0 10.5V1.5l1 1.9C2.4 2 4.8.8 7.8.8 12.2.8 16 2.8 16 6zm5-2.8L24 6l-3 2.8V3.2z"/></svg>`;
                  const label = c.shadowLabel || c.sizeLabel;
                  const cm = c.size ? ` (${c.size} cm)` : '';
                  return `<span class="entry-tag ${st === 'special' ? 'highlight' : 'rare'}">${svg}${label}${cm}</span>`;
                })()}
                ${c.location ? `<span class="entry-tag effect">${c.location}</span>` : ''}
                ${c.weather !== 'Any Weather' ? `<span class="entry-tag rare">${c.weather}</span>` : ''}
              </div>
              <div class="entry-detail">
                <strong>Giờ:</strong> ${c.time} • <strong>Thời tiết:</strong> ${c.weather} • <strong>Mùa:</strong> ${c.season}<br/>
                ${c.starPrice ? `<strong>Giá sao:</strong> ${c.starPrice}<br/>` : ''}
                ${c.distribution ? `<strong>Phân bố:</strong> ${c.distribution}<br/>` : ''}
                ${c.islets ? `<strong>Đảo Sao:</strong> ${c.islets}` : `<strong>Kích thước:</strong> ${c.size}`}
              </div>
            </article>`;
          })
          .join('')
      : `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy sinh vật phù hợp.</p></div>`;

    gridEl.querySelectorAll('.own-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        toggleOwned(btn.dataset.ownKey);
        renderCreatures();
      })
    );
  }

  // ========================
  // TAB 5: TIỂU ĐẢO STARSEA (44)
  // ========================
  let isletFilter = 'all';

  function renderIslets() {
    const chipsEl = document.getElementById('islet-filter-chips');
    const gridEl = document.getElementById('islets-grid');
    if (!chipsEl || !gridEl) return;

    const list = APP_DATA.islets || [];
    const galSet = Array.from(new Set(list.map((i) => i.galaxy).filter(Boolean)));
    const filters = [{ id: 'all', label: `Tất cả (${list.length})` }, ...galSet.map((g) => ({ id: g, label: g }))];

    chipsEl.innerHTML = filters.map((f) => `<button class="chip ${isletFilter === f.id ? 'active' : ''}" data-if="${f.id}">${f.label}</button>`).join('');
    chipsEl.querySelectorAll('.chip').forEach((b) =>
      b.addEventListener('click', () => {
        isletFilter = b.dataset.if;
        renderIslets();
      })
    );

    const q = (document.getElementById('islet-search')?.value || '').trim().toLowerCase();
    const filtered = list.filter((i) => {
      if (isletFilter !== 'all' && i.galaxy !== isletFilter) return false;
      if (!q) return true;
      return (
        i.viName.toLowerCase().includes(q) ||
        i.name.toLowerCase().includes(q) ||
        i.type.toLowerCase().includes(q) ||
        i.creatures.join(' ').toLowerCase().includes(q) ||
        i.specialties.join(' ').toLowerCase().includes(q)
      );
    });

    gridEl.innerHTML = filtered.length
      ? filtered
          .map(
            (i) => `
          <article class="entry-card">
            <div class="entry-top">
              <div>
                <div class="entry-title">${i.viName}</div>
                <div class="entry-sub">${i.name} • ${i.galaxy} ${i.zone ? `(${i.zone})` : ''}</div>
              </div>
            </div>
            <div class="entry-tags">
              <span class="entry-tag effect">${i.type}</span>
              ${i.specialties.slice(0, 3).map((s) => `<span class="entry-tag highlight">${s}</span>`).join('')}
            </div>
            <div class="entry-detail">
              ${i.creatures.length ? `<strong>Sinh vật:</strong> ${i.creatures.slice(0, 8).join(', ')}${i.creatures.length > 8 ? '...' : ''}<br/>` : ''}
              ${i.desc}
            </div>
          </article>`
          )
          .join('')
      : `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy tiểu đảo phù hợp.</p></div>`;
  }

  // ========================
  // TAB 6: HÀNG XÓM & QUÀ (17)
  // ========================
  function renderNeighbors() {
    const gridEl = document.getElementById('neighbors-grid');
    if (!gridEl) return;
    const list = APP_DATA.neighbors || [];
    const q = (document.getElementById('neighbor-search')?.value || '').trim().toLowerCase();
    const filtered = list.filter((n) => {
      if (!q) return true;
      const giftHit = (n.lovedGifts || []).some((g) => (g.vie || '').toLowerCase().includes(q) || (g.eng || '').toLowerCase().includes(q));
      return n.name.toLowerCase().includes(q) || (n.viName || '').toLowerCase().includes(q) || (n.galaxy || '').toLowerCase().includes(q) || giftHit;
    });

    gridEl.innerHTML = filtered.length
      ? filtered
          .map((n) => {
            const giftsHtml = (n.lovedGifts || []).length
              ? n.lovedGifts.map((g) => `<span class="entry-tag rare">${g.vie}</span>`).join('')
              : `<span class="entry-tag">Chưa có dữ liệu quà yêu thích</span>`;
            return `
            <article class="entry-card">
              <div class="entry-top">
                <div class="entry-top-main">
                  ${n.img ? `<img class="entry-icon" src="${n.img}" alt="${n.viName}" loading="lazy" />` : ''}
                  <div>
                    <div class="entry-title">${n.viName}</div>
                    <div class="entry-sub">Thiên hà: ${n.galaxy} • Sinh nhật: ${n.birthday}</div>
                  </div>
                </div>
              </div>
              <div class="entry-tags">${giftsHtml}</div>
              <div class="entry-detail">${n.desc}</div>
            </article>`;
          })
          .join('')
      : `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy hàng xóm phù hợp.</p></div>`;
  }

  // ========================
  // TAB 7 & 8: NỘI THẤT (918) & THỜI TRANG (685)
  // ========================
  let furnCat = 'all';
  let furnLimit = 60;
  let clothCat = 'all';
  let clothLimit = 60;

  function renderFurniture() {
    const chipsEl = document.getElementById('furniture-filter-chips');
    const gridEl = document.getElementById('furniture-grid');
    const moreEl = document.getElementById('furniture-more-wrap');
    if (!chipsEl || !gridEl) return;

    const list = APP_DATA.furniture || [];
    const cats = ['all', ...Array.from(new Set(list.map((x) => x.category))).slice(0, 10)];
    chipsEl.innerHTML = cats
      .map((c) => `<button class="chip ${furnCat === c ? 'active' : ''}" data-fc="${c}">${c === 'all' ? `Tất cả (${list.length})` : c}</button>`)
      .join('');
    chipsEl.querySelectorAll('.chip').forEach((b) =>
      b.addEventListener('click', () => {
        furnCat = b.dataset.fc;
        furnLimit = 60;
        renderFurniture();
      })
    );

    const missingOnly = document.getElementById('furniture-missing-only')?.checked || false;
    const q = (document.getElementById('furniture-search')?.value || '').trim().toLowerCase();

    const filtered = list.filter((f) => {
      const ownKey = `furn:${f.id}`;
      if (missingOnly && ownedSet.has(ownKey)) return false;
      if (furnCat !== 'all' && f.category !== furnCat) return false;
      if (!q) return true;
      return f.viName.toLowerCase().includes(q) || f.name.toLowerCase().includes(q) || (f.setTheme || '').toLowerCase().includes(q) || f.materials.join(' ').toLowerCase().includes(q);
    });

    const visible = filtered.slice(0, furnLimit);
    gridEl.innerHTML = visible.length
      ? visible
          .map((f) => {
            const ownKey = `furn:${f.id}`;
            const isOwned = ownedSet.has(ownKey);
            return `
            <article class="entry-card ${isOwned ? 'owned' : ''}">
              <div class="entry-top">
                <div class="entry-top-main">
                  ${f.img ? `<img class="entry-icon" src="${f.img}" alt="${f.viName}" loading="lazy" />` : ''}
                  <div>
                    <div class="entry-title">${f.viName}</div>
                    <div class="entry-sub">${f.name} • ${f.category}</div>
                  </div>
                </div>
                <button type="button" class="own-btn ${isOwned ? 'active' : ''}" data-own-key="${ownKey}">${isOwned ? 'Đã có' : '+ Có'}</button>
              </div>
              <div class="entry-tags">
                ${f.sellPrice ? `<span class="entry-tag highlight">Bán: ${f.sellPrice} Dough</span>` : ''}
                ${f.buyPrice ? `<span class="entry-tag">Mua: ${f.buyPrice} Dough</span>` : ''}
                ${f.setTheme ? `<span class="entry-tag effect">Bộ: ${f.setTheme}</span>` : ''}
              </div>
              ${f.materials.length ? `<div class="entry-detail"><strong>Chế tạo:</strong> ${f.materials.join(', ')}</div>` : ''}
            </article>`;
          })
          .join('')
      : `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy nội thất phù hợp.</p></div>`;

    gridEl.querySelectorAll('.own-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        toggleOwned(btn.dataset.ownKey);
        renderFurniture();
      })
    );

    moreEl.innerHTML =
      filtered.length > furnLimit
        ? `<button type="button" class="btn-secondary" id="btn-more-furn">Xem thêm (${filtered.length - furnLimit} món nữa)</button>`
        : '';
    document.getElementById('btn-more-furn')?.addEventListener('click', () => {
      furnLimit += 60;
      renderFurniture();
    });
  }

  function renderClothing() {
    const chipsEl = document.getElementById('clothing-filter-chips');
    const gridEl = document.getElementById('clothing-grid');
    const moreEl = document.getElementById('clothing-more-wrap');
    if (!chipsEl || !gridEl) return;

    const list = APP_DATA.clothing || [];
    const cats = ['all', ...Array.from(new Set(list.map((x) => x.category))).slice(0, 10)];
    chipsEl.innerHTML = cats
      .map((c) => `<button class="chip ${clothCat === c ? 'active' : ''}" data-cc="${c}">${c === 'all' ? `Tất cả (${list.length})` : c}</button>`)
      .join('');
    chipsEl.querySelectorAll('.chip').forEach((b) =>
      b.addEventListener('click', () => {
        clothCat = b.dataset.cc;
        clothLimit = 60;
        renderClothing();
      })
    );

    const missingOnly = document.getElementById('clothing-missing-only')?.checked || false;
    const q = (document.getElementById('clothing-search')?.value || '').trim().toLowerCase();

    const filtered = list.filter((c) => {
      const ownKey = `cloth:${c.id}`;
      if (missingOnly && ownedSet.has(ownKey)) return false;
      if (clothCat !== 'all' && c.category !== clothCat) return false;
      if (!q) return true;
      return c.viName.toLowerCase().includes(q) || c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
    });

    const visible = filtered.slice(0, clothLimit);
    gridEl.innerHTML = visible.length
      ? visible
          .map((c) => {
            const ownKey = `cloth:${c.id}`;
            const isOwned = ownedSet.has(ownKey);
            return `
            <article class="entry-card ${isOwned ? 'owned' : ''}">
              <div class="entry-top">
                <div class="entry-top-main">
                  ${c.img ? `<img class="entry-icon" src="${c.img}" alt="${c.viName}" loading="lazy" />` : ''}
                  <div>
                    <div class="entry-title">${c.viName}</div>
                    <div class="entry-sub">${c.name} • ${c.category}</div>
                  </div>
                </div>
                <button type="button" class="own-btn ${isOwned ? 'active' : ''}" data-own-key="${ownKey}">${isOwned ? 'Đã có' : '+ Có'}</button>
              </div>
              <div class="entry-tags">
                ${c.sellPrice ? `<span class="entry-tag highlight">Bán: ${c.sellPrice} Dough</span>` : ''}
                <span class="entry-tag effect">${c.category}</span>
              </div>
            </article>`;
          })
          .join('')
      : `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy trang phục phù hợp.</p></div>`;

    gridEl.querySelectorAll('.own-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        toggleOwned(btn.dataset.ownKey);
        renderClothing();
      })
    );

    moreEl.innerHTML =
      filtered.length > clothLimit
        ? `<button type="button" class="btn-secondary" id="btn-more-cloth">Xem thêm (${filtered.length - clothLimit} món nữa)</button>`
        : '';
    document.getElementById('btn-more-cloth')?.addEventListener('click', () => {
      clothLimit += 60;
      renderClothing();
    });
  }

  // ========================
  // TAB 9: ĐỒ THU THẬP (FORAGE)
  // ========================
  let forageFilter = 'all';
  function renderForage() {
    const list = APP_DATA.forage || [];
    const types = Array.from(new Set(list.map((x) => x.type).filter(Boolean)));
    const chipsEl = document.getElementById('forage-filter-chips');
    if (chipsEl) {
      chipsEl.innerHTML = [
        { id: 'all', label: `Tất cả (${list.length})` },
        ...types.map((t) => ({ id: t, label: `${t} (${list.filter((x) => x.type === t).length})` }))
      ]
        .map((c) => `<button type="button" class="chip ${forageFilter === c.id ? 'active' : ''}" data-ff="${c.id}">${c.label}</button>`)
        .join('');
      chipsEl.querySelectorAll('.chip').forEach((btn) =>
        btn.addEventListener('click', () => {
          forageFilter = btn.dataset.ff;
          renderForage();
        })
      );
    }

    const q = (document.getElementById('forage-search')?.value || '').trim().toLowerCase();
    const missingOnly = document.getElementById('forage-missing-only')?.checked;
    const filtered = list.filter((x) => {
      if (forageFilter !== 'all' && x.type !== forageFilter) return false;
      if (missingOnly && ownedSet.has(`forage:${x.id}`)) return false;
      if (!q) return true;
      return `${x.viName} ${x.name} ${x.type} ${(x.locations || []).join(' ')} ${x.description || ''}`.toLowerCase().includes(q);
    });

    const grid = document.getElementById('forage-grid');
    if (!grid) return;
    grid.innerHTML = filtered
      .map((x) => {
        const key = `forage:${x.id}`;
        const isOwned = ownedSet.has(key);
        return `
        <article class="entry-card ${isOwned ? 'owned' : ''}">
          <div class="entry-top">
            <div class="entry-top-main">
              ${x.icon ? `<img class="entry-icon" src="${x.icon}" alt="" loading="lazy" />` : ''}
              <div>
                <div class="entry-title">${x.viName || x.name}</div>
                <div class="entry-sub">${x.name}</div>
              </div>
            </div>
            <button type="button" class="own-btn ${isOwned ? 'active' : ''}" data-own="${key}">${isOwned ? 'Đã có' : 'Đánh dấu'}</button>
          </div>
          <div class="entry-tags">
            <span class="entry-tag">${x.type}</span>
            ${x.sellPrice ? `<span class="entry-tag highlight">Bán ${x.sellPrice} Xu</span>` : ''}
            ${(x.locations || []).slice(0, 2).map((l) => `<span class="entry-tag effect">${l}</span>`).join('')}
          </div>
          ${x.description ? `<div class="entry-detail">${x.description}</div>` : ''}
        </article>`;
      })
      .join('');

    grid.querySelectorAll('.own-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        toggleOwned(btn.dataset.own);
        renderForage();
      })
    );
  }

  // ========================
  // TAB 10: CHẾ TẠO & THẺ TẠO
  // ========================
  let craftLimit = 60;
  function renderCrafting() {
    const list = APP_DATA.craftRecipes || [];
    const q = (document.getElementById('crafting-search')?.value || '').trim().toLowerCase();
    const missingOnly = document.getElementById('crafting-missing-only')?.checked;
    const filtered = list.filter((x) => {
      if (missingOnly && ownedSet.has(`craft:${x.id}`)) return false;
      if (!q) return true;
      const matStr = (x.materials || []).map((m) => m.name).join(' ');
      return `${x.viName} ${x.name} ${x.outputName} ${matStr} ${x.obtainedFrom || ''}`.toLowerCase().includes(q);
    });

    const slice = filtered.slice(0, craftLimit);
    const grid = document.getElementById('crafting-grid');
    const moreEl = document.getElementById('crafting-more-wrap');
    if (!grid) return;

    grid.innerHTML = slice
      .map((x) => {
        const key = `craft:${x.id}`;
        const isOwned = ownedSet.has(key);
        const mats = (x.materials || []).map((m) => `${m.name} ×${m.qty}`).join(', ');
        return `
        <article class="entry-card ${isOwned ? 'owned' : ''}">
          <div class="entry-top">
            <div class="entry-top-main">
              ${x.icon ? `<img class="entry-icon" src="${x.icon}" alt="" loading="lazy" />` : ''}
              <div>
                <div class="entry-title">${x.viName || x.name}</div>
                <div class="entry-sub">${x.outputName ? `Tạo ra: ${x.outputName} ×${x.outputQty || 1}` : x.name}</div>
              </div>
            </div>
            <button type="button" class="own-btn ${isOwned ? 'active' : ''}" data-own="${key}">${isOwned ? 'Đã học' : 'Đánh dấu'}</button>
          </div>
          <div class="entry-tags">
            ${x.obtainedFrom ? `<span class="entry-tag effect">${x.obtainedFrom}</span>` : ''}
          </div>
          ${mats ? `<div class="entry-detail"><strong>Nguyên liệu:</strong> ${mats}</div>` : ''}
        </article>`;
      })
      .join('');

    grid.querySelectorAll('.own-btn').forEach((btn) =>
      btn.addEventListener('click', () => {
        toggleOwned(btn.dataset.own);
        renderCrafting();
      })
    );

    if (moreEl) {
      moreEl.innerHTML =
        filtered.length > craftLimit
          ? `<button type="button" class="btn-secondary" id="btn-more-craft">Xem thêm (${filtered.length - craftLimit} thẻ nữa)</button>`
          : '';
      document.getElementById('btn-more-craft')?.addEventListener('click', () => {
        craftLimit += 60;
        renderCrafting();
      });
    }
  }

  // ========================
  // TAB 11: BỘ SƯU TẬP (SETS)
  // ========================
  let setsFilter = 'all';
  function renderSets() {
    const fSets = (APP_DATA.furnitureSets || []).map((s) => ({ ...s, kindLabel: 'Bộ Nội Thất', kindKey: 'furniture' }));
    const oSets = (APP_DATA.outfitSets || []).map((s) => ({ ...s, kindLabel: 'Bộ Thời Trang', kindKey: 'outfit' }));
    const all = [...fSets, ...oSets];

    const chipsEl = document.getElementById('sets-filter-chips');
    if (chipsEl) {
      chipsEl.innerHTML = [
        { id: 'all', label: `Tất cả (${all.length})` },
        { id: 'furniture', label: `Nội Thất (${fSets.length})` },
        { id: 'outfit', label: `Thời Trang (${oSets.length})` },
      ]
        .map((c) => `<button type="button" class="chip ${setsFilter === c.id ? 'active' : ''}" data-sf="${c.id}">${c.label}</button>`)
        .join('');
      chipsEl.querySelectorAll('.chip').forEach((btn) =>
        btn.addEventListener('click', () => {
          setsFilter = btn.dataset.sf;
          renderSets();
        })
      );
    }

    const q = (document.getElementById('sets-search')?.value || '').trim().toLowerCase();
    const filtered = all.filter((s) => {
      if (setsFilter !== 'all' && s.kindKey !== setsFilter) return false;
      if (!q) return true;
      return `${s.viName} ${s.name} ${(s.pieces || []).join(' ')} ${s.description || ''}`.toLowerCase().includes(q);
    });

    const grid = document.getElementById('sets-grid');
    if (!grid) return;
    grid.innerHTML = filtered
      .map(
        (s) => `
        <article class="entry-card">
          <div class="entry-top">
            <div class="entry-top-main">
              ${s.icon ? `<img class="entry-icon" src="${s.icon}" alt="" loading="lazy" />` : ''}
              <div>
                <div class="entry-title">${s.viName || s.name}</div>
                <div class="entry-sub">${s.name}</div>
              </div>
            </div>
          </div>
          <div class="entry-tags">
            <span class="entry-tag ${s.kindKey === 'outfit' ? 'rare' : 'effect'}">${s.kindLabel}</span>
            <span class="entry-tag highlight">${s.pieceCount} món</span>
          </div>
          ${s.pieces && s.pieces.length ? `<div class="entry-detail"><strong>Gồm:</strong> ${s.pieces.slice(0, 8).join(', ')}${s.pieces.length > 8 ? ` (+${s.pieces.length - 8} món)` : ''}</div>` : ''}
        </article>`
      )
      .join('');
  }

  // ========================
  // TAB 12: CỬA HÀNG, TIỀN TỆ & DỤNG CỤ
  // ========================
  let econFilter = 'all';
  function renderEconomy() {
    const shops = (APP_DATA.shops || []).map((x) => ({ ...x, group: 'shop', groupLabel: 'Cửa Hàng' }));
    const curs = (APP_DATA.currencies || []).map((x) => ({ ...x, group: 'currency', groupLabel: 'Tiền Tệ' }));
    const items = (APP_DATA.items || []).map((x) => ({ ...x, group: 'item', groupLabel: 'Dụng Cụ / Vật Phẩm' }));
    const all = [...shops, ...curs, ...items];

    const chipsEl = document.getElementById('economy-filter-chips');
    if (chipsEl) {
      chipsEl.innerHTML = [
        { id: 'all', label: `Tất cả (${all.length})` },
        { id: 'shop', label: `Cửa Hàng (${shops.length})` },
        { id: 'currency', label: `Tiền Tệ (${curs.length})` },
        { id: 'item', label: `Dụng Cụ & Vật Phẩm (${items.length})` },
      ]
        .map((c) => `<button type="button" class="chip ${econFilter === c.id ? 'active' : ''}" data-ef="${c.id}">${c.label}</button>`)
        .join('');
      chipsEl.querySelectorAll('.chip').forEach((btn) =>
        btn.addEventListener('click', () => {
          econFilter = btn.dataset.ef;
          renderEconomy();
        })
      );
    }

    const q = (document.getElementById('economy-search')?.value || '').trim().toLowerCase();
    const filtered = all.filter((x) => {
      if (econFilter !== 'all' && x.group !== econFilter) return false;
      if (!q) return true;
      return `${x.viName} ${x.name} ${x.keeper || ''} ${x.source || ''} ${x.category || ''} ${x.description || ''}`.toLowerCase().includes(q);
    });

    const grid = document.getElementById('economy-grid');
    if (!grid) return;
    grid.innerHTML = filtered
      .map(
        (x) => `
        <article class="entry-card">
          <div class="entry-top">
            <div class="entry-top-main">
              ${x.icon ? `<img class="entry-icon" src="${x.icon}" alt="" loading="lazy" />` : ''}
              <div>
                <div class="entry-title">${x.viName || x.name}</div>
                <div class="entry-sub">${x.name}</div>
              </div>
            </div>
          </div>
          <div class="entry-tags">
            <span class="entry-tag ${x.group === 'shop' ? 'highlight' : x.group === 'currency' ? 'effect' : ''}">${x.groupLabel}</span>
            ${x.keeper ? `<span class="entry-tag effect">Chủ tiệm: ${x.keeper}</span>` : ''}
            ${x.currencies && x.currencies.length ? `<span class="entry-tag">Tiền: ${x.currencies.join(', ')}</span>` : ''}
            ${x.source ? `<span class="entry-tag">${x.source}</span>` : ''}
            ${x.sellPrice ? `<span class="entry-tag highlight">Bán ${x.sellPrice}</span>` : ''}
            ${x.buyPrice ? `<span class="entry-tag highlight">Mua ${x.buyPrice}</span>` : ''}
          </div>
          ${x.description ? `<div class="entry-detail">${x.description}</div>` : ''}
        </article>`
      )
      .join('');
  }

  // ========================
  // TAB 13: FARM DOUGH & MẸO
  // ========================
  function renderMechanics() {
    const doughEl = document.getElementById('dough-container');
    if (doughEl && APP_DATA.doughGuide) {
      doughEl.innerHTML = APP_DATA.doughGuide
        .map(
          (d) => `
          <article class="mech-card">
            <span class="crop-badge" style="background:rgba(255,214,10,0.22);color:var(--gold);">${d.step}</span>
            <h3>${d.title}</h3>
            <p>${d.desc}</p>
          </article>`
        )
        .join('');
    }
    const el = document.getElementById('mechanics-container');
    el.innerHTML = APP_DATA.mechanics
      .map(
        (m) => `
        <article class="mech-card">
          ${m.tag ? `<span class="crop-badge" style="background:var(--accent-soft);color:var(--accent-2);">${m.tag}</span>` : ''}
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
        </article>`
      )
      .join('');
  }

  async function boot() {
    initTheme();
    initSidebar();
    await loadData();
    updateCollectionSummary();

    const setCnt = (id, n) => {
      const el = document.getElementById(id);
      if (el) el.textContent = n;
    };
    setCnt('cnt-flowers', (APP_DATA.flowers || []).length);
    setCnt('cnt-recipes', (APP_DATA.recipes || []).length);
    setCnt('cnt-creatures', (APP_DATA.fish || []).length + (APP_DATA.bugs || []).length);
    setCnt('cnt-forage', (APP_DATA.forage || []).length);
    setCnt('cnt-islets', (APP_DATA.islets || []).length);
    setCnt('cnt-neighbors', (APP_DATA.neighbors || []).length);
    setCnt('cnt-crafting', (APP_DATA.craftRecipes || []).length);
    setCnt('cnt-furniture', (APP_DATA.furniture || []).length);
    setCnt('cnt-clothing', (APP_DATA.clothing || []).length);
    setCnt('cnt-sets', (APP_DATA.furnitureSets || []).length + (APP_DATA.outfitSets || []).length);
    setCnt('cnt-economy', (APP_DATA.shops || []).length + (APP_DATA.currencies || []).length + (APP_DATA.items || []).length);

    renderSpeciesChips();
    renderFlowerList();
    renderCrops();
    renderRecipes();
    renderCreatures();
    renderForage();
    renderIslets();
    renderNeighbors();
    renderCrafting();
    renderFurniture();
    renderClothing();
    renderSets();
    renderEconomy();
    renderMechanics();

    document.getElementById('flower-search')?.addEventListener('input', renderFlowerList);
    document.getElementById('flower-missing-only')?.addEventListener('change', renderFlowerList);
    document.getElementById('recipe-search')?.addEventListener('input', renderRecipes);
    document.getElementById('creature-search')?.addEventListener('input', renderCreatures);
    document.getElementById('forage-search')?.addEventListener('input', renderForage);
    document.getElementById('forage-missing-only')?.addEventListener('change', renderForage);
    document.getElementById('islet-search')?.addEventListener('input', renderIslets);
    document.getElementById('neighbor-search')?.addEventListener('input', renderNeighbors);
    document.getElementById('crafting-search')?.addEventListener('input', () => { craftLimit = 60; renderCrafting(); });
    document.getElementById('crafting-missing-only')?.addEventListener('change', () => { craftLimit = 60; renderCrafting(); });
    document.getElementById('furniture-search')?.addEventListener('input', () => { furnLimit = 60; renderFurniture(); });
    document.getElementById('furniture-missing-only')?.addEventListener('change', () => { furnLimit = 60; renderFurniture(); });
    document.getElementById('clothing-search')?.addEventListener('input', () => { clothLimit = 60; renderClothing(); });
    document.getElementById('clothing-missing-only')?.addEventListener('change', () => { clothLimit = 60; renderClothing(); });
    document.getElementById('sets-search')?.addEventListener('input', renderSets);
    document.getElementById('economy-search')?.addEventListener('input', renderEconomy);

    ['cf-galaxy', 'cf-time', 'cf-weather', 'cf-season', 'cf-size', 'cf-strict', 'cf-missing-only'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', renderCreatures);
    });
    document.getElementById('cf-reset')?.addEventListener('click', () => {
      ['cf-galaxy', 'cf-time', 'cf-weather', 'cf-season', 'cf-size'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = 'all';
      });
      ['cf-strict', 'cf-missing-only'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.checked = false;
      });
      const searchEl = document.getElementById('creature-search');
      if (searchEl) searchEl.value = '';
      creatureFilter = 'all';
      creatureLocFilter = 'all';
      renderCreatures();
    });
  }

  boot();
})();
