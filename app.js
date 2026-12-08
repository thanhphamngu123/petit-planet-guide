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
      ...APP_DATA.flowers.map((f) => ({ id: f.id, label: f.viName }))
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

    if (!APP_DATA.flowers.length) {
      listEl.innerHTML = `
        <div class="species-card">
          <h3>Chưa nạp được data.json</h3>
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
            const rec = !c.base ? sp.recipes.find((r) => r.result === cid) : null;
            const verifyHtml = rec
              ? rec.status === 'pending'
                ? `<span class="verify-badge verify-pending">Cần kiểm chứng</span>`
                : `<span class="verify-badge verify-ok">Đã xác nhận</span>`
              : '';
            return `
              <button class="color-item ${isSel ? 'selected' : ''}" data-species="${sp.id}" data-color="${cid}">
                ${iconHtml}
                <span class="color-meta">
                  <span class="color-name">${c.viName}</span>
                  <span class="color-sub">${c.name}</span>
                  <span class="tier-tag ${tier.cls}">${tier.label}</span>
                  ${verifyHtml}
                </span>
              </button>`;
          })
          .join('');

        const titleText = sp.viName.includes(sp.name) ? sp.viName : `${sp.viName} (${sp.name})`;
        return `
          <div class="species-card">
            <div class="species-header">
              <div class="species-title"><span>${titleText}</span></div>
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
            <h3>${col.viName} (${col.name})</h3>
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
            <h3>${col.viName} (${col.name})</h3>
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
          ${renderSampleCell(col, 'is-result', col.viName)}
          ${renderSampleCell(null, '', 'Ô trống')}
          ${renderSampleCell(p1, 'is-parent', p1?.viName)}
          ${renderSampleCell(p2, 'is-parent', p2?.viName)}
          ${renderSampleCell(null, '', 'Ô trống')}
          ${renderSampleCell(null, '', 'Ô trống')}
          ${renderSampleCell(col, 'is-result', col.viName)}
          ${renderSampleCell(null, '', 'Ô trống')}
        `;
      }
      // Kiểu Xen Kẽ (Checkerboard X): cả 4 ô trống chữ thập đều chạm cả p1 và p2 (tính cả đường chéo)
      return `
        ${renderSampleCell(p1, 'is-parent', p1?.viName)}
        ${renderSampleCell(col, 'is-result', col.viName)}
        ${renderSampleCell(p2, 'is-parent', p2?.viName)}
        ${renderSampleCell(col, 'is-result', col.viName)}
        ${renderSampleCell(p2, 'is-parent', p2?.viName)}
        ${renderSampleCell(col, 'is-result', col.viName)}
        ${renderSampleCell(p2, 'is-parent', p2?.viName)}
        ${renderSampleCell(col, 'is-result', col.viName)}
        ${renderSampleCell(p1, 'is-parent', p1?.viName)}
      `;
    };

    const sampleGridHtml = `
      <div class="sample-layout-box">
        <div class="sample-layout-header">
          <h4>Ô đất mẫu (Tính cả 8 ô xung quanh &amp; ô chéo)</h4>
        </div>
        <div class="sample-toggle-row">
          <button type="button" class="sample-mode-btn active" data-mode="checker">Kiểu Xen Kẽ (Khuyên dùng)</button>
          <button type="button" class="sample-mode-btn" data-mode="pair">Kiểu Đặt Cặp</button>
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
          <h3>${col.viName} (${col.name})</h3>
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
  }

  // ========================
  // TAB 2: CROPS & MECHANICS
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
      { id: 'vegetable', label: 'Rau Củ (8)' },
      { id: 'fruit', label: 'Trái Cây (6)' },
      { id: 'grain', label: 'Ngũ Cốc (3)' }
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
            <span class="tier-tag tier-hybrid">Uncommon • 10 Dough</span>
          </div>
        </div>
        <div class="stage-box">
          <img src="${currentCrop.imgs.plump}" alt="Plump ${currentCrop.viName}" />
          <div>
            <strong>Plump (Khổng lồ)</strong>
            <span class="tier-tag tier-rare">Rare • 15 Dough</span>
          </div>
        </div>
        <div class="stage-box">
          <img src="${currentCrop.imgs.strange}" alt="Strange ${currentCrop.viName}" />
          <div>
            <strong>Strange (Kỳ dị)</strong>
            <span class="tier-tag tier-rare">Rare • 15 Dough</span>
          </div>
        </div>
        <div class="stage-box">
          <img src="${currentCrop.imgs.dreamcrown}" alt="Dreamcrown ${currentCrop.viName}" />
          <div>
            <strong>Dreamcrown</strong>
            <span class="tier-tag tier-stellar">Stellar • 30 Dough</span>
          </div>
        </div>`;
    }

    el.innerHTML = APP_DATA.crops
      .map((crop) => {
        let cardImg = crop.img;
        let gridData = crop.grid.map((row) => row.map((txt) => ({ label: txt, img: '' })));
        if (currentCrop) {
          if (crop.id === 'plump') {
            cardImg = currentCrop.imgs.plump;
            gridData = [
              [{ label: currentCrop.viName, img: currentCrop.imgs.normal }, { label: currentCrop.viName, img: currentCrop.imgs.normal }, { label: currentCrop.viName, img: currentCrop.imgs.normal }],
              [{ label: currentCrop.viName, img: currentCrop.imgs.normal }, { label: currentCrop.viName, img: currentCrop.imgs.normal }, { label: currentCrop.viName, img: currentCrop.imgs.normal }]
            ];
          } else if (crop.id === 'strange') {
            cardImg = currentCrop.imgs.strange;
            gridData = [
              [{ label: currentCrop.viName, img: currentCrop.imgs.normal }, { label: partnerCrop.viName, img: partnerCrop.imgs.normal }, { label: currentCrop.viName, img: currentCrop.imgs.normal }],
              [{ label: partnerCrop.viName, img: partnerCrop.imgs.normal }, { label: currentCrop.viName, img: currentCrop.imgs.normal }, { label: partnerCrop.viName, img: partnerCrop.imgs.normal }]
            ];
          } else if (crop.id === 'dreamcrown') {
            cardImg = currentCrop.imgs.dreamcrown;
            gridData = [
              [{ label: `Plump`, img: currentCrop.imgs.plump }, { label: `Hạt thường`, img: currentCrop.imgs.normal }],
              [{ label: `Strange`, img: currentCrop.imgs.strange }, { label: `Hạt thường`, img: currentCrop.imgs.normal }]
            ];
          }
        }
        const cols = gridData[0]?.length || 2;
        const cells = gridData
          .flat()
          .map((cell) => `<div class="mini-cell">${cell.img ? `<img src="${cell.img}" alt="${cell.label}" />` : ''}<span>${cell.label}</span></div>`)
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
            <div class="crop-tip">${crop.tip}</div>
          </article>`;
      })
      .join('');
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
      { id: 'effect', label: 'Có Hiệu Ứng (Buff)' },
      { id: 'loved', label: 'Món Yêu Thích (Loved)' }
    ];

    chipsEl.innerHTML = filters
      .map((f) => `<button class="chip ${recipeFilter === f.id ? 'active' : ''}" data-rf="${f.id}">${f.label}</button>`)
      .join('');
    chipsEl.querySelectorAll('.chip').forEach((b) => {
      b.addEventListener('click', () => {
        recipeFilter = b.dataset.rf;
        renderRecipes();
      });
    });

    const q = (document.getElementById('recipe-search')?.value || '').trim().toLowerCase();
    const filtered = list
      .filter((r) => {
        if (recipeFilter === 'Cooking Pot' || recipeFilter === 'Oven' || recipeFilter === 'Blender') {
          if (r.station !== recipeFilter) return false;
        } else if (recipeFilter === 'effect' && !r.effect) {
          return false;
        } else if (recipeFilter === 'loved' && !r.lovedBy) {
          return false;
        }
        if (!q) return true;
        return (
          r.name.toLowerCase().includes(q) ||
          (r.viName || '').toLowerCase().includes(q) ||
          r.ingredients.toLowerCase().includes(q) ||
          (r.effect || '').toLowerCase().includes(q) ||
          (r.lovedBy || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.strength || 0) - (a.strength || 0));

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy công thức phù hợp.</p></div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (r) => `
        <article class="entry-card">
          <div class="entry-top">
            ${r.img ? `<img class="entry-icon" src="${r.img}" alt="${r.name}" loading="lazy" />` : ''}
            <div>
              <div class="entry-title">${r.viName ? `${r.viName}` : r.name}</div>
              <div class="entry-sub">${r.viName ? `${r.name} • ` : ''}${r.type} • ${r.station}</div>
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
      .join('');
  }

  // ========================
  // TAB 4: CÁ & CÔN TRÙNG
  // ========================
  let creatureFilter = 'all';
  let creatureLocFilter = 'all';

  function matchesGalaxy(c, selGalaxy, strict) {
    if (selGalaxy === 'all') return true;
    const g = (c.galaxy || '').toLowerCase();
    const isCommon = g.includes('chung') || g === 'biển' || g === 'bờ biển' || g === 'nước ngọt' || g === 'hang động' || g === 'núi';
    if (selGalaxy === 'Tiểu đảo Starsea') {
      return g.includes('starsea') || g.includes('islet') || (!strict && isCommon);
    }
    if (selGalaxy === 'Season of Snowfall') {
      return g.includes('snowfall') || (!strict && isCommon);
    }
    if (g.includes(selGalaxy.toLowerCase())) return true;
    return !strict && isCommon;
  }

  function matchesTime(c, selTime, strict) {
    if (selTime === 'all') return true;
    if (c.time === selTime) return true;
    return !strict && c.time === 'Any time';
  }

  function matchesWeather(c, selWeather, strict) {
    if (selWeather === 'all') return true;
    if (selWeather === 'Any Weather') return c.weather === 'Any Weather';
    if (c.weather === selWeather) return true;
    return !strict && c.weather === 'Any Weather';
  }

  function matchesSeason(c, selSeason, strict) {
    if (selSeason === 'all') return true;
    if (c.season.includes(selSeason)) return true;
    return !strict && c.season === 'Year-Round';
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

    chipsEl.innerHTML = filters
      .map((f) => `<button class="chip ${creatureFilter === f.id ? 'active' : ''}" data-cf="${f.id}">${f.label}</button>`)
      .join('');
    chipsEl.querySelectorAll('.chip').forEach((b) => {
      b.addEventListener('click', () => {
        creatureFilter = b.dataset.cf;
        renderCreatures();
      });
    });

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

    if (locChipsEl) {
      locChipsEl.innerHTML = locFilters
        .map((lf) => `<button class="chip ${creatureLocFilter === lf.id ? 'active' : ''}" data-lf="${lf.id}">${lf.label}</button>`)
        .join('');
      locChipsEl.querySelectorAll('.chip').forEach((b) => {
        b.addEventListener('click', () => {
          creatureLocFilter = b.dataset.lf;
          renderCreatures();
        });
      });
    }

    const selGalaxy = document.getElementById('cf-galaxy')?.value || 'all';
    const selTime = document.getElementById('cf-time')?.value || 'all';
    const selWeather = document.getElementById('cf-weather')?.value || 'all';
    const selSeason = document.getElementById('cf-season')?.value || 'all';
    const selSize = document.getElementById('cf-size')?.value || 'all';
    const strict = document.getElementById('cf-strict')?.checked || false;

    const q = (document.getElementById('creature-search')?.value || '').trim().toLowerCase();
    const filtered = all
      .filter((c) => {
        if (creatureFilter === 'fish' && c.group !== 'fish') return false;
        if (creatureFilter === 'bug' && c.group !== 'bug') return false;
        if (creatureFilter === 'high' && (c.price || 0) < 150) return false;
        if (creatureLocFilter !== 'all' && c.locCat !== creatureLocFilter) return false;
        if (!matchesGalaxy(c, selGalaxy, strict)) return false;
        if (!matchesTime(c, selTime, strict)) return false;
        if (!matchesWeather(c, selWeather, strict)) return false;
        if (!matchesSeason(c, selSeason, strict)) return false;
        if (selSize !== 'all' && c.sizeTier !== selSize) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          (c.viName || '').toLowerCase().includes(q) ||
          c.type.toLowerCase().includes(q) ||
          (c.location || '').toLowerCase().includes(q) ||
          (c.distribution || '').toLowerCase().includes(q) ||
          (c.islets || '').toLowerCase().includes(q) ||
          (c.galaxy || '').toLowerCase().includes(q) ||
          c.weather.toLowerCase().includes(q) ||
          c.time.toLowerCase().includes(q) ||
          c.season.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => (b.price || 0) - (a.price || 0));

    const countEl = document.getElementById('cf-result-count');
    if (countEl) countEl.textContent = `Tìm thấy ${filtered.length} loài`;

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy sinh vật phù hợp với điều kiện đã chọn.</p></div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (c) => `
        <article class="entry-card">
          <div class="entry-top">
            ${c.img ? `<img class="entry-icon" src="${c.img}" alt="${c.name}" loading="lazy" />` : ''}
            <div>
              <div class="entry-title">${c.viName || c.name}</div>
              <div class="entry-sub">${c.viName ? `${c.name} • ` : ''}${c.type}</div>
            </div>
          </div>
          <div class="entry-tags">
            <span class="entry-tag highlight">Giá max: ${c.price} Dough</span>
            ${c.sizeLabel ? `<span class="entry-tag rare">${c.sizeLabel}</span>` : ''}
            ${c.location ? `<span class="entry-tag effect">${c.location}</span>` : ''}
            ${c.galaxy && c.galaxy !== 'Chung' ? `<span class="entry-tag">${c.galaxy}</span>` : ''}
            ${c.weather !== 'Any Weather' ? `<span class="entry-tag rare">${c.weather}</span>` : ''}
          </div>
          <div class="entry-detail">
            <strong>Giờ:</strong> ${c.time} • <strong>Thời tiết:</strong> ${c.weather} • <strong>Mùa:</strong> ${c.season}<br/>
            ${c.starPrice ? `<strong>Giá theo sao:</strong> ${c.starPrice}<br/>` : ''}
            ${c.distribution ? `<strong>Phân bố:</strong> ${c.distribution}<br/>` : ''}
            ${c.islets ? `<strong>Đảo Sao:</strong> ${c.islets}` : `<strong>Kích thước:</strong> ${c.size}`}
          </div>
        </article>`
      )
      .join('');
  }

  // ========================
  // TAB 5: HÀNG XÓM & QUÀ TẶNG
  // ========================
  function renderNeighbors() {
    const gridEl = document.getElementById('neighbors-grid');
    if (!gridEl) return;
    const list = APP_DATA.neighbors || [];
    const q = (document.getElementById('neighbor-search')?.value || '').trim().toLowerCase();
    const filtered = list.filter((n) => {
      if (!q) return true;
      const giftHit = (n.lovedGifts || []).some(
        (g) => (g.vie || '').toLowerCase().includes(q) || (g.eng || '').toLowerCase().includes(q)
      );
      return (
        n.name.toLowerCase().includes(q) ||
        (n.viName || '').toLowerCase().includes(q) ||
        (n.galaxy || '').toLowerCase().includes(q) ||
        giftHit
      );
    });

    if (!filtered.length) {
      gridEl.innerHTML = `<div class="species-card"><p style="color:var(--text-muted);">Không tìm thấy hàng xóm phù hợp.</p></div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map((n) => {
        const giftsHtml = (n.lovedGifts || []).length
          ? n.lovedGifts.map((g) => `<span class="entry-tag rare">${g.vie}</span>`).join('')
          : `<span class="entry-tag">Chưa có dữ liệu quà yêu thích</span>`;
        return `
          <article class="entry-card">
            <div class="entry-top">
              ${n.img ? `<img class="entry-icon" src="${n.img}" alt="${n.viName}" loading="lazy" />` : ''}
              <div>
                <div class="entry-title">${n.viName}</div>
                <div class="entry-sub">Thiên hà: ${n.galaxy} • Sinh nhật: ${n.birthday}</div>
              </div>
            </div>
            <div class="entry-tags">${giftsHtml}</div>
            <div class="entry-detail">${n.desc}</div>
          </article>`;
      })
      .join('');
  }

  function renderMechanics() {
    const doughEl = document.getElementById('dough-container');
    if (doughEl && APP_DATA.doughGuide) {
      doughEl.innerHTML = APP_DATA.doughGuide
        .map(
          (d) => `
          <article class="mech-card">
            <span class="crop-badge" style="background:rgba(251,191,36,0.22);color:#fde047;">${d.step}</span>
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
          ${m.tag ? `<span class="crop-badge" style="background:rgba(56,189,248,0.2);color:#7dd3fc;">${m.tag}</span>` : ''}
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
    renderCrops();
    renderRecipes();
    renderCreatures();
    renderNeighbors();
    renderMechanics();

    document.getElementById('flower-search').addEventListener('input', renderFlowerList);
    document.getElementById('recipe-search')?.addEventListener('input', renderRecipes);
    document.getElementById('creature-search')?.addEventListener('input', renderCreatures);
    document.getElementById('neighbor-search')?.addEventListener('input', renderNeighbors);
    ['cf-galaxy', 'cf-time', 'cf-weather', 'cf-season', 'cf-size', 'cf-strict'].forEach((id) => {
      document.getElementById(id)?.addEventListener('change', renderCreatures);
    });
    document.getElementById('cf-reset')?.addEventListener('click', () => {
      ['cf-galaxy', 'cf-time', 'cf-weather', 'cf-season', 'cf-size'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = 'all';
      });
      const strictEl = document.getElementById('cf-strict');
      if (strictEl) strictEl.checked = false;
      const searchEl = document.getElementById('creature-search');
      if (searchEl) searchEl.value = '';
      creatureFilter = 'all';
      creatureLocFilter = 'all';
      renderCreatures();
    });
  }

  boot();
})();
