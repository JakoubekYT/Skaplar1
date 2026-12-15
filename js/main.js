/* ==========================================================================
   SKAPLAR — Interactive Logic (V3 Flagship Edition)
   - Segmented Obsidian Dark <-> Alabaster Light Theme Switcher
   - Scroll progress hairline + active section spy in navbar
   - Interactive 3D Clamshell 360° Snap-Lock viewer (slider + steps + autoplay)
   - Day-in-the-Life interactive presets loading straight into 3D Configurator
   - ALL 5 Editions dynamically updating real 1/2/3-pod 3D renders (Zero prices)
   - Copy build summary + persistent Waitlist sync
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     ICONS (Minimalist debossed-style line vectors matching 3D pods)
     ------------------------------------------------------------------------ */
  const ICONS = {
    core: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="8" rx="4"/><line x1="9" y1="12" x2="15" y2="12"/></svg>`,
    hr: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.6-8.6-8.7C2.2 8.2 4.3 5 7.4 5c1.8 0 3.4 1 4.6 2.5C13.2 6 14.8 5 16.6 5c3.1 0 5.2 3.2 4 6.3C19 15.4 12 20 12 20z"/><path d="M5 12h3.4l1.5-2.6 2.2 5 1.7-3.4H19"/></svg>`,
    nfc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M7.5 9.5a4.5 4.5 0 0 1 0 5"/><path d="M10.8 7.4a8.2 8.2 0 0 1 0 9.2"/><path d="M14.2 5.4a11.8 11.8 0 0 1 0 13.2"/><path d="M17.6 3.8a15.2 15.2 0 0 1 0 16.4"/></svg>`,
    sport: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="14.5" cy="5" r="2"/><path d="M6.5 19.5l3.2-4.7 3.1 1.6 1.2 3.8"/><path d="M10.2 11.4l2.7-2.4 2.8 1.5 2.3-1.4"/><path d="M9.7 14.8l1.7-4.1"/></svg>`,
    temp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 14.76V5a2 2 0 0 0-4 0v9.76a4 4 0 1 0 4 0z"/><circle cx="12" cy="17" r="1.4" fill="currentColor"/></svg>`,
    sleep: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11z"/></svg>`,
    battery: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="16" height="10" rx="2.5"/><path d="M21 10v4"/><line x1="7" y1="10.2" x2="7" y2="13.8"/><line x1="11" y1="10.2" x2="11" y2="13.8"/><line x1="15" y1="10.2" x2="15" y2="13.8"/></svg>`
  };

  /* ------------------------------------------------------------------------
     DATA: 7 MODULES & ALL 5 EDITIONS WITH 1/2/3-POD 3D RENDERS (ZERO PRICES)
     ------------------------------------------------------------------------ */
  const MODULES = [
    {
      id: 'core',
      code: 'MOD-01',
      name: 'Hlavní kapsle SKAPLAR',
      short: 'SKAPLAR',
      required: true,
      weight: 9.0,
      batteryDelta: 0,
      spec: '9 g · základ',
      desc: 'Delší zahnutá kapsle s vyraženým logem SKAPLAR. Obsahuje řídicí čip, hlavní baterii a úspornou Bluetooth 5.3 synchronizaci.'
    },
    {
      id: 'hr',
      code: 'MOD-02',
      name: 'Biometrie · Tep & HRV',
      short: 'Tep & HRV',
      required: false,
      weight: 2.5,
      batteryDelta: -1.5,
      spec: '2,5 g · PPG optika',
      desc: 'Nepřetržité měření srdečního tepu a variability (HRV) pomocí zapuštěného optického senzoru na čisté spodní polovině kapsle.'
    },
    {
      id: 'nfc',
      code: 'MOD-03',
      name: 'NFC · Platby & přístup',
      short: 'NFC',
      required: false,
      weight: 2.0,
      batteryDelta: 0,
      spec: '2,0 g · pasivní',
      desc: 'Bezkontaktní platby, přístupové karty do kanceláře, chytré zámky nebo sdílení vizitky bez jakékoliv spotřeby baterie.'
    },
    {
      id: 'sport',
      code: 'MOD-04',
      name: 'Sport · Krokoměr',
      short: 'Sport',
      required: false,
      weight: 2.2,
      batteryDelta: -0.8,
      spec: '2,2 g · 3osý pohyb',
      desc: 'Přesné sledování kroků, kadence běhu a denní aktivity bez nutnosti nosit na zápěstí těžké sportovní hodinky.'
    },
    {
      id: 'temp',
      code: 'MOD-05',
      name: 'Teploměr · Regenerace',
      short: 'Teplota',
      required: false,
      weight: 2.1,
      batteryDelta: -0.6,
      spec: '2,1 g · trend °C',
      desc: 'Sleduje jemné odchylky kožní teploty pro včasné rozpoznání únavy, přetrénování a kvality každodenní regenerace.'
    },
    {
      id: 'sleep',
      code: 'MOD-06',
      name: 'Spánek · Klidový režim',
      short: 'Spánek',
      required: false,
      weight: 2.3,
      batteryDelta: -0.9,
      spec: '2,3 g · fáze spánku',
      desc: 'Vyhodnocuje délku i fáze spánku a noční klidový tep, aniž by tě ve tmě kdykoliv oslnil rozsvícený displej.'
    },
    {
      id: 'battery',
      code: 'MOD-07',
      name: 'Baterie · Extra výdrž',
      short: 'Baterie +',
      required: false,
      weight: 3.2,
      batteryDelta: 7.0,
      spec: '3,2 g · +7 dní',
      desc: 'Přídavný článkový modul v identickém Clamshell těle, který prodlouží chod celé sestavy až na dva týdny mimo nabíječku.'
    }
  ];

  const EDITIONS = [
    {
      id: 'navy',
      name: 'Midnight Navy',
      badge: 'Hero edice',
      sub: 'Glacier Ice-Blue & broušený titan',
      cordDesc: 'Námořnická modrá šňůrka · 4,6 mm',
      desc: 'Vlajková kombinace hluboké námořnické modré, ledově modrého biometrického modulu a saténového broušeného titanu.',
      photos: { 1: 'img/navy-1pod.jpg', 2: 'img/navy-2pods.jpg', 3: 'img/edition-navy.jpg' },
      cordColor: '#1d365c',
      swatches: ['#193054', '#b9d6ec', '#aeb6c0'],
      coreStyle: { bg: '#1e3557', ink: '#f2f6fb' },
      podPalette: [
        { bg: '#c5ddf0', ink: '#0d1b2e' },
        { bg: '#aeb6c0', ink: '#10151c' },
        { bg: '#162844', ink: '#e8eff8' }
      ]
    },
    {
      id: 'stealth',
      name: 'Stealth Black',
      badge: 'Monochrom',
      sub: 'Matný antracit & gunmetal titan',
      cordDesc: 'Černá pletená šňůrka · 4,6 mm',
      desc: 'Dokonale nenápadné celočerné provedení s tmavě antracitovými moduly, broušeným gunmetalem a stříbrnou zadní sponou.',
      photos: { 1: 'img/stealth-1pod.jpg', 2: 'img/stealth-2pods.jpg', 3: 'img/edition-stealth.jpg' },
      cordColor: '#1b1f26',
      swatches: ['#15181e', '#343b46', '#7b8491'],
      coreStyle: { bg: '#20252e', ink: '#eef2f7' },
      podPalette: [
        { bg: '#2e3440', ink: '#edf1f7' },
        { bg: '#454d5b', ink: '#f3f6fa' },
        { bg: '#1a1e26', ink: '#dce3ee' }
      ]
    },
    {
      id: 'terracotta',
      name: 'Terracotta Clay',
      badge: 'Zemitá edice',
      sub: 'Pálená hlína, slonovina & tmavý bronz',
      cordDesc: 'Terakotová šňůrka · 4,6 mm',
      desc: 'Teplý odstín pálené hlíny doplněný kontrastní matnou slonovinovou kapslí a zadní sponou z tmavého broušeného bronzu.',
      photos: { 1: 'img/terracotta-1pod.jpg', 2: 'img/terracotta-2pods.jpg', 3: 'img/edition-terracotta.jpg' },
      cordColor: '#8d432b',
      swatches: ['#b65b3d', '#e5dfd5', '#3d332d'],
      coreStyle: { bg: '#a85136', ink: '#fdf6f2' },
      podPalette: [
        { bg: '#bf6547', ink: '#fff7f3' },
        { bg: '#e6e0d6', ink: '#261e1a' },
        { bg: '#8f442c', ink: '#fff5f0' }
      ]
    },
    {
      id: 'sand',
      name: 'Sand Ivory',
      badge: 'Minimalistická',
      sub: 'Křídová bílá & champagne titan',
      cordDesc: 'Pískově bílá šňůrka · 4,6 mm',
      desc: 'Čistá, světlá kombinace pískově bílého výpletu, křídově matných kapslí a jemného saténového titanu v odstínu champagne.',
      photos: { 1: 'img/sand-1pod.jpg', 2: 'img/sand-2pods.jpg', 3: 'img/edition-sand.jpg' },
      cordColor: '#c9c5bc',
      swatches: ['#e8e5de', '#c4b8a3', '#8c8475'],
      coreStyle: { bg: '#c8bca6', ink: '#1d1a15' },
      podPalette: [
        { bg: '#ebe9e3', ink: '#1c1d1f' },
        { bg: '#dcd8ce', ink: '#1e1c18' },
        { bg: '#a39782', ink: '#ffffff' }
      ]
    },
    {
      id: 'burgundy',
      name: 'Burgundy Rose',
      badge: 'Limitovaná',
      sub: 'Vínový mat, dusty rose & champagne',
      cordDesc: 'Vínová pletená šňůrka · 4,6 mm',
      desc: 'Hluboká vínová pletená šňůrka se sametovými kapslemi v tlumené růžové a kovovým akcentem v tónu champagne.',
      photos: { 1: 'img/burgundy-1pod.jpg', 2: 'img/burgundy-2pods.jpg', 3: 'img/edition-burgundy.jpg' },
      cordColor: '#69212c',
      swatches: ['#7d2936', '#b8626b', '#b8ab96'],
      coreStyle: { bg: '#812b38', ink: '#fff4f5' },
      podPalette: [
        { bg: '#9b3d4a', ink: '#fff4f5' },
        { bg: '#be666f', ink: '#fff6f7' },
        { bg: '#b4a894', ink: '#1c1915' }
      ]
    }
  ];

  const PRESETS = {
    ultralight: ['hr'],
    minimal: ['hr', 'nfc'],
    hero: ['hr', 'nfc', 'battery'],
    sport: ['hr', 'sport', 'temp', 'sleep'],
    full: ['hr', 'nfc', 'sport', 'temp', 'sleep', 'battery']
  };

  const DAY_PRESETS = {
    city: { label: 'Ráno & město', mods: ['nfc'] },
    workout: { label: 'Trénink & voda', mods: ['hr', 'sport'] },
    night: { label: 'Tichý spánek', mods: ['hr', 'temp', 'sleep'] }
  };

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  const state = {
    editionId: 'navy',
    selectedMods: new Set(PRESETS.hero),
    wristSize: 'M',
    currentRenderSrc: 'img/edition-navy.jpg',
    mechStep: 0,
    mechAutoTimer: null
  };

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2500);
  }

  function getEdition(id = state.editionId) {
    return EDITIONS.find((e) => e.id === id) || EDITIONS[0];
  }

  function getActiveModules() {
    return MODULES.filter((m) => m.required || state.selectedMods.has(m.id));
  }

  function getOptionalActiveModules() {
    return MODULES.filter((m) => !m.required && state.selectedMods.has(m.id));
  }

  function computeSpecs() {
    const active = getActiveModules();
    const cordAndClaspWeight = 2.5;
    const weight = cordAndClaspWeight + active.reduce((sum, m) => sum + m.weight, 0);
    const batteryRaw = 8.5 + active.reduce((sum, m) => sum + m.batteryDelta, 0);
    const batteryDays = Math.max(4, Math.round(batteryRaw));
    return {
      totalCount: active.length,
      optionalCount: state.selectedMods.size,
      weight: Math.round(weight),
      batteryDays
    };
  }

  function resolveStagePhoto() {
    const ed = getEdition();
    const optCount = state.selectedMods.size;
    if (optCount <= 1) return ed.photos[1];
    if (optCount === 2) return ed.photos[2];
    return ed.photos[3];
  }

  /* ------------------------------------------------------------------------
     SEGMENTED THEME SWITCHER (DARK <-> LIGHT)
     ------------------------------------------------------------------------ */
  function syncThemeUI() {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    const metaTheme = $('meta[name="theme-color"]');

    $$('[data-set-theme]').forEach((btn) => {
      const isActive = btn.dataset.setTheme === theme;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#05070b' : '#f7f7f4');
    }
  }

  function initTheme() {
    syncThemeUI();
    $$('[data-set-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.setTheme;
        const current = document.documentElement.getAttribute('data-theme') || 'dark';
        if (next === current) return;
        document.documentElement.setAttribute('data-theme', next);
        try {
          localStorage.setItem('skaplar-theme', next);
        } catch (e) {}
        syncThemeUI();
        showToast(next === 'light' ? 'Světlý režim aktivní' : 'Tmavý režim aktivní');
      });
    });
  }

  /* ------------------------------------------------------------------------
     SCROLL PROGRESS BAR + ACTIVE NAV SPY
     ------------------------------------------------------------------------ */
  function initScrollChrome() {
    const bar = $('#scrollProgress');
    const navLinks = $$('#navLinks a[href^="#"]');
    const sections = navLinks
      .map((a) => document.querySelector(a.getAttribute('href')))
      .filter(Boolean);

    const updateProgress = () => {
      if (!bar) return;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const pct = Math.min(100, Math.max(0, (window.scrollY / max) * 100));
      bar.style.width = `${pct.toFixed(2)}%`;
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    if ('IntersectionObserver' in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === id));
          });
        },
        { rootMargin: '-32% 0px -56% 0px' }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     HERO SEAMLESS LOOPING VIDEO CONTROL
     ------------------------------------------------------------------------ */
  function initHeroVideo() {
    const video = $('#heroVideo');
    const btn = $('#heroVideoToggle');
    const dot = $('#heroVideoDot');
    const txt = $('#heroVideoTxt');
    if (!video || !btn) return;

    const updateBtn = (paused) => {
      btn.setAttribute('aria-pressed', String(paused));
      if (dot) dot.textContent = paused ? '▶' : '●';
      if (txt) txt.textContent = paused ? 'Spustit smyčku' : 'Pozastavit smyčku';
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      video.pause();
      updateBtn(true);
    } else {
      const p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => updateBtn(true));
      }
      updateBtn(false);
    }

    btn.addEventListener('click', () => {
      if (video.paused) {
        video.play().then(() => updateBtn(false)).catch(() => {});
      } else {
        video.pause();
        updateBtn(true);
      }
    });
  }

  /* ------------------------------------------------------------------------
     INTERACTIVE 3D CLAMSHELL 360° MECHANISM VIEWER (#mechanika)
     ------------------------------------------------------------------------ */
  const MECH_META = [
    { status: 'OTEVŘENO · 68°', locked: false },
    { status: 'DOSEDÁ · 22°', locked: false },
    { status: 'ZAMČENO · 360° LOCK', locked: true }
  ];

  function setMechStep(stepIdx) {
    const idx = Math.max(0, Math.min(2, Number(stepIdx) || 0));
    state.mechStep = idx;

    $$('[data-mech-img]').forEach((img) => {
      img.classList.toggle('is-active', Number(img.dataset.mechImg) === idx);
    });
    $$('[data-mech-step]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.mechStep) === idx);
    });

    const slider = $('#mechSlider');
    if (slider && Number(slider.value) !== idx) {
      slider.value = String(idx);
    }

    const meta = MECH_META[idx];
    const statusEl = $('#mechStatus');
    const dotEl = $('#mechDot');
    if (statusEl) statusEl.textContent = meta.status;
    if (dotEl) dotEl.classList.toggle('is-locked', meta.locked);
  }

  function stopMechAuto() {
    if (state.mechAutoTimer) {
      clearInterval(state.mechAutoTimer);
      state.mechAutoTimer = null;
    }
    const btn = $('#mechAutoBtn');
    if (btn) btn.textContent = '▶ Přehrát zaklapnutí';
  }

  function initClamshellViewer() {
    const slider = $('#mechSlider');
    const autoBtn = $('#mechAutoBtn');

    if (slider) {
      slider.addEventListener('input', () => {
        stopMechAuto();
        setMechStep(slider.value);
      });
    }

    $$('[data-mech-step]').forEach((btn) => {
      btn.addEventListener('click', () => {
        stopMechAuto();
        setMechStep(btn.dataset.mechStep);
      });
    });

    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        if (state.mechAutoTimer) {
          stopMechAuto();
          return;
        }
        autoBtn.textContent = '■ Zastavit ukázku';
        setMechStep(0);
        let step = 0;
        state.mechAutoTimer = setInterval(() => {
          step = (step + 1) % 3;
          setMechStep(step);
        }, 1250);
      });
    }
  }

  /* ------------------------------------------------------------------------
     RENDER: 7 MODULES CATALOG & UNIFORM 5-COLORWAY EDITIONS
     ------------------------------------------------------------------------ */
  function renderModulesCatalog() {
    const grid = $('#modulesGrid');
    if (!grid) return;

    grid.innerHTML = MODULES.map((m) => {
      const active = m.required || state.selectedMods.has(m.id);
      const btnMarkup = m.required
        ? `<span style="color:var(--accent);font-weight:600;">Součást základu</span>`
        : `<button class="mod-add-btn ${active ? 'is-added' : ''}" type="button" data-catalog-mod="${m.id}">
             ${active ? 'V sestavě ✓' : '+ Přidat'}
           </button>`;

      return `
        <article class="mod-card">
          <div class="mod-card__top">
            <div class="mod-pod-icon" aria-hidden="true">${ICONS[m.id]}</div>
            <span class="mod-card__code">${m.code}</span>
          </div>
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
          <div class="mod-card__meta">
            <span>${m.spec}</span>
            ${btnMarkup}
          </div>
        </article>
      `;
    }).join('');
  }

  function renderEditionsGallery() {
    const grid = $('#editionsGrid');
    if (!grid) return;

    grid.innerHTML = EDITIONS.map((ed) => {
      const swatches = ed.swatches
        .map((hex) => `<span style="background:${hex};" title="${ed.name}"></span>`)
        .join('');

      return `
        <article class="edition-card">
          <div class="edition-card__img">
            <img src="${ed.photos[3]}" alt="SKAPLAR ${ed.name} — 3D studiový pohled" loading="lazy" width="1440" height="960">
            <span class="edition-badge">${ed.badge}</span>
          </div>
          <div class="edition-card__body">
            <div class="edition-card__head">
              <h3>${ed.name}</h3>
              <div class="swatch-row" aria-hidden="true">${swatches}</div>
            </div>
            <p>${ed.desc}</p>
            <div class="edition-card__foot">
              <span class="edition-card__cord">${ed.cordDesc}</span>
              <button class="btn btn--ghost btn--sm" type="button" data-pick-edition="${ed.id}">
                Zvolit edici
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ------------------------------------------------------------------------
     RENDER: 3D CONFIGURATOR (ALL 5 EDITIONS LIVE + CORD DOCK + ZERO PRICES)
     ------------------------------------------------------------------------ */
  function updateStageRender() {
    const box = $('#stageRenderBox');
    const img = $('#stageRenderImg');
    const chip = $('#stageChip');
    const ed = getEdition();
    const optCount = state.selectedMods.size;

    if (chip) {
      const modWord = optCount === 1 ? 'modul' : optCount >= 2 && optCount <= 4 ? 'moduly' : 'modulů';
      chip.textContent = `${ed.name} · ${optCount} ${modWord} + jádro`;
    }

    const nextSrc = resolveStagePhoto();
    if (!img || !box) return;

    if (state.currentRenderSrc !== nextSrc) {
      state.currentRenderSrc = nextSrc;
      box.classList.add('is-swapping');
      const preload = new Image();
      preload.onload = () => {
        img.src = nextSrc;
        img.alt = `SKAPLAR ${ed.name} — studiový 3D náhled sestavy`;
        requestAnimationFrame(() => box.classList.remove('is-swapping'));
      };
      preload.onerror = () => {
        img.src = nextSrc;
        box.classList.remove('is-swapping');
      };
      preload.src = nextSrc;
    }
  }

  function renderCordDock() {
    const rail = $('#cordRail');
    const hint = $('#dockHint');
    if (!rail) return;

    const ed = getEdition();
    const optional = getOptionalActiveModules();
    rail.style.setProperty('--cord-color', ed.cordColor);

    const coreBtn = `
      <span class="dock-pod dock-pod--core" role="listitem"
            style="background:${ed.coreStyle.bg};color:${ed.coreStyle.ink};">
        SKAPLAR
      </span>
    `;

    const podBtns = optional.map((m, i) => {
      const pal = ed.podPalette[i % ed.podPalette.length];
      return `
        <button class="dock-pod" type="button" role="listitem"
                data-dock-remove="${m.id}"
                title="Kliknutím odebereš modul ${m.short}"
                style="background:${pal.bg};color:${pal.ink};">
          ${ICONS[m.id]}
          <span>${m.short}</span>
        </button>
      `;
    }).join('');

    rail.innerHTML = coreBtn + podBtns;

    if (hint) {
      hint.textContent = optional.length === 0
        ? 'Přidej alespoň jeden modul vpravo'
        : 'Kliknutím na modul ho odebereš';
    }
  }

  function renderEditionSwatches() {
    const wrap = $('#editionSwatches');
    if (!wrap) return;

    wrap.innerHTML = EDITIONS.map((ed) => {
      const active = ed.id === state.editionId;
      return `
        <button class="ed-pill ${active ? 'is-active' : ''}"
                type="button"
                role="radio"
                aria-checked="${active}"
                data-edition="${ed.id}">
          <span class="ed-dot" style="background:linear-gradient(135deg, ${ed.swatches[0]} 45%, ${ed.swatches[1]} 100%);"></span>
          <span>
            <span class="ed-pill__name">${ed.name}</span><br>
            <span class="ed-pill__sub">${ed.sub}</span>
          </span>
        </button>
      `;
    }).join('');
  }

  function renderModuleToggles() {
    const wrap = $('#modToggles');
    if (!wrap) return;

    const optionalMods = MODULES.filter((m) => !m.required);
    wrap.innerHTML = optionalMods.map((m) => {
      const isOn = state.selectedMods.has(m.id);
      return `
        <button class="mod-toggle ${isOn ? 'is-on' : ''}"
                type="button"
                aria-pressed="${isOn}"
                data-toggle-mod="${m.id}">
          <span class="mod-toggle__l">
            <span class="mod-toggle__ico" aria-hidden="true">${ICONS[m.id]}</span>
            <span>
              <span class="mod-toggle__name">${m.short}</span>
              <span class="mod-toggle__meta">${m.spec}</span>
            </span>
          </span>
          <span class="mod-toggle__check" aria-hidden="true">${isOn ? '✓' : '+'}</span>
        </button>
      `;
    }).join('');
  }

  function syncPresetButtons() {
    const currentSorted = Array.from(state.selectedMods).sort().join(',');
    $$('#presetList .preset-btn').forEach((btn) => {
      const presetKey = btn.dataset.preset;
      const targetSorted = (PRESETS[presetKey] || []).slice().sort().join(',');
      btn.classList.toggle('is-active', currentSorted === targetSorted);
    });
  }

  function syncStatsAndWaitlist() {
    const ed = getEdition();
    const specs = computeSpecs();
    const activeNames = getActiveModules().map((m) => m.short);

    const elCount = $('#statCount');
    const elWeight = $('#statWeight');
    const elBattery = $('#statBattery');
    const elCtrlEd = $('#ctrlEditionName');
    const elCtrlMods = $('#ctrlModCount');
    const elWlEd = $('#wlEdition');
    const elWlMods = $('#wlMods');

    if (elCount) elCount.textContent = `${specs.totalCount} ks`;
    if (elWeight) elWeight.textContent = `~${specs.weight} g`;
    if (elBattery) elBattery.textContent = `${specs.batteryDays} dní`;
    if (elCtrlEd) elCtrlEd.textContent = ed.name;
    if (elCtrlMods) elCtrlMods.textContent = `${specs.optionalCount} / 6 aktivních`;

    const capsuleWord = specs.totalCount <= 4 ? 'kapsle' : 'kapslí';
    if (elWlEd) elWlEd.textContent = `${ed.name} · ${specs.totalCount} ${capsuleWord}`;
    if (elWlMods) elWlMods.textContent = activeNames.join(' · ');
  }

  function syncAll() {
    updateStageRender();
    renderCordDock();
    renderEditionSwatches();
    renderModuleToggles();
    renderModulesCatalog();
    syncPresetButtons();
    syncStatsAndWaitlist();
  }

  function toggleModule(modId, silent = false) {
    const mod = MODULES.find((m) => m.id === modId);
    if (!mod || mod.required) return;

    if (state.selectedMods.has(modId)) {
      state.selectedMods.delete(modId);
      if (!silent) showToast(`Odebrán modul ${mod.short}`);
    } else {
      state.selectedMods.add(modId);
      if (!silent) showToast(`Zaklapnut modul ${mod.short}`);
    }
    syncAll();
  }

  function setEdition(editionId, scrollToConfig = false) {
    const ed = getEdition(editionId);
    state.editionId = ed.id;
    syncAll();
    showToast(`Zvolena edice ${ed.name}`);
    if (scrollToConfig) {
      const target = $('#konfigurator');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* ------------------------------------------------------------------------
     EVENT DELEGATION
     ------------------------------------------------------------------------ */
  function initInteractions() {
    // Day-in-the-life preset cards -> load into 3D configurator
    $$('[data-day-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dp = DAY_PRESETS[btn.dataset.dayPreset];
        if (!dp) return;
        state.selectedMods = new Set(dp.mods);
        syncAll();
        showToast(`Načtena sestava: ${dp.label}`);
        const target = $('#konfigurator');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Configurator quick presets
    const presetList = $('#presetList');
    if (presetList) {
      presetList.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-preset]');
        if (!btn) return;
        const list = PRESETS[btn.dataset.preset];
        if (!list) return;
        state.selectedMods = new Set(list);
        syncAll();
        showToast(`Načtena předvolba: ${btn.textContent.trim()}`);
      });
    }

    // Edition swatches
    const swatches = $('#editionSwatches');
    if (swatches) {
      swatches.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-edition]');
        if (!btn) return;
        setEdition(btn.dataset.edition, false);
      });
    }

    // Module toggles
    const toggles = $('#modToggles');
    if (toggles) {
      toggles.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-toggle-mod]');
        if (!btn) return;
        toggleModule(btn.dataset.toggleMod);
      });
    }

    // Cord dock remove click
    const dock = $('#cordRail');
    if (dock) {
      dock.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-dock-remove]');
        if (!btn) return;
        toggleModule(btn.dataset.dockRemove);
      });
    }

    // Copy build summary
    const copyBtn = $('#copyBuildBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const ed = getEdition();
        const specs = computeSpecs();
        const mods = getActiveModules().map((m) => m.short).join(' + ');
        const summary = `SKAPLAR (${ed.name}) — ${mods} (~${specs.weight} g, výdrž ~${specs.batteryDays} dní) · skaplar.com`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(summary).then(
            () => showToast('Sestava zkopírována do schránky'),
            () => showToast(summary)
          );
        } else {
          showToast('Sestava připravena k uložení na waitlist');
        }
      });
    }

    // Modules catalog quick add/remove
    const catalog = $('#modulesGrid');
    if (catalog) {
      catalog.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-catalog-mod]');
        if (!btn) return;
        toggleModule(btn.dataset.catalogMod);
      });
    }

    // Editions gallery pick
    const editionsGrid = $('#editionsGrid');
    if (editionsGrid) {
      editionsGrid.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pick-edition]');
        if (!btn) return;
        setEdition(btn.dataset.pickEdition, true);
      });
    }

    // Mobile nav burger
    const burger = $('#navBurger');
    const navLinks = $('#navLinks');
    if (burger && navLinks) {
      burger.addEventListener('click', () => {
        const open = navLinks.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', String(open));
      });
      navLinks.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
          navLinks.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     WAITLIST FORM (ZERO PRICES, PERSISTED IN LOCALSTORAGE)
     ------------------------------------------------------------------------ */
  function initWaitlist() {
    const form = $('#waitlistForm');
    const done = $('#waitlistDone');
    const sizes = $('#wristSizes');
    const editBtn = $('#wlEditBtn');
    const codeEl = $('#wlCode');
    const doneText = $('#wlDoneText');

    if (sizes) {
      sizes.addEventListener('click', (e) => {
        const opt = e.target.closest('[data-size]');
        if (!opt) return;
        state.wristSize = opt.dataset.size;
        $$('#wristSizes .size-opt').forEach((b) => b.classList.toggle('is-active', b === opt));
      });
    }

    const showConfirmed = (entry) => {
      if (!form || !done) return;
      form.style.display = 'none';
      done.classList.add('is-visible');
      if (codeEl) codeEl.textContent = `ZÁPIS #${entry.code}`;
      if (doneText) {
        doneText.textContent = `Uložili jsme ${entry.email} (${entry.edition}, velikost ${entry.size}, moduly: ${entry.mods}). Ozveme se před spuštěním první série.`;
      }
    };

    try {
      const saved = JSON.parse(localStorage.getItem('skaplar-waitlist') || 'null');
      if (saved && saved.email && saved.code) {
        showConfirmed(saved);
      }
    } catch (e) {}

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = $('#wlEmail');
        const noteInput = $('#wlNote');
        const email = (emailInput ? emailInput.value : '').trim();

        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showToast('Zadej prosím platnou e-mailovou adresu.');
          if (emailInput) emailInput.focus();
          return;
        }

        const ed = getEdition();
        const mods = getActiveModules().map((m) => m.short).join(', ');
        const code = 'SKP-' + String(Math.floor(1000 + Math.random() * 9000));
        const entry = {
          code,
          email,
          edition: ed.name,
          size: state.wristSize,
          mods,
          note: (noteInput ? noteInput.value : '').trim(),
          ts: Date.now()
        };

        try {
          localStorage.setItem('skaplar-waitlist', JSON.stringify(entry));
        } catch (err) {}

        showConfirmed(entry);
        showToast('Zápis na waitlist byl uložen.');
      });
    }

    if (editBtn && form && done) {
      editBtn.addEventListener('click', () => {
        done.classList.remove('is-visible');
        form.style.display = 'flex';
      });
    }
  }

  /* ------------------------------------------------------------------------
     SCROLL REVEAL
     ------------------------------------------------------------------------ */
  function initReveal() {
    const els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initScrollChrome();
    initHeroVideo();
    initClamshellViewer();
    renderEditionsGallery();
    syncAll();
    initInteractions();
    initWaitlist();
    initReveal();
  });
})();
