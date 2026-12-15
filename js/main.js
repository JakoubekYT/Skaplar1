/* ==========================================================================
   SKAPLAR V4 — Interactive Apple-Style Hardware Site + Live 3D Studio Engine
   - Borderless 8-bracelet clasp-free Showcase Carousel (syncs into Live Studio)
   - Interactive Clamshell 360° open -> closing -> locked scrubber
   - Real-Time Raytraced Cycles Multi-Pass Canvas Studio (unlimited colors!)
   - Infinite Sensor Ecosystem tabs + real downloadable Open Pod .STL
   ========================================================================== */

(() => {
  'use strict';

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2400);
  }

  /* ------------------------------------------------------------------------
     1. 8 CLASP-FREE GALLERY COMBINATIONS (Rendered directly from Blender)
     ------------------------------------------------------------------------ */
  const GALLERY = [
    {
      name: 'Midnight Navy & Glacier',
      desc: 'Tmavě modrá pletená gumička, ledově modrý tep, broušený titan NFC a hluboká modrá baterie.',
      img: 'img/gallery-navy.jpg',
      dot: 'linear-gradient(135deg, #1b345c 50%, #a9cce8 100%)',
      studio: {
        cord: '#1c345a',
        clasp: { finish: 'matte', color: '#1b355e' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#a8cbe8' },
          { icon: 'nfc',     finish: 'metal', color: '#d8dce2' },
          { icon: 'battery', finish: 'matte', color: '#162b4d' }
        ]
      }
    },
    {
      name: 'Obsidian Stealth',
      desc: 'Celočerná pružná gumička s antracitovými kapslemi a tmavým broušeným gunmetalem.',
      img: 'img/gallery-stealth.jpg',
      dot: 'linear-gradient(135deg, #1c1f24 50%, #525964 100%)',
      studio: {
        cord: '#202328',
        clasp: { finish: 'matte', color: '#22262d' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#343a44' },
          { icon: 'nfc',     finish: 'metal', color: '#5d6572' },
          { icon: 'battery', finish: 'matte', color: '#22262d' }
        ]
      }
    },
    {
      name: 'Forest Olive & Titanium',
      desc: 'Lesní zelená pletená gumička, šalvějová biometrie, stříbrný titan a grafit.',
      img: 'img/gallery-olive.jpg',
      dot: 'linear-gradient(135deg, #2e4c2d 50%, #9ac2aa 100%)',
      studio: {
        cord: '#315230',
        clasp: { finish: 'matte', color: '#395a38' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#9ac2aa' },
          { icon: 'nfc',     finish: 'metal', color: '#d8dce2' },
          { icon: 'battery', finish: 'matte', color: '#373e48' }
        ]
      }
    },
    {
      name: 'Terracotta & Ivory',
      desc: 'Teplý odstín pálené hlíny s kontrastní křídovou kapslí a tmavým titanem.',
      img: 'img/gallery-terracotta.jpg',
      dot: 'linear-gradient(135deg, #b85838 50%, #e5dfd5 100%)',
      studio: {
        cord: '#9c462b',
        clasp: { finish: 'matte', color: '#b55637' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#c46241' },
          { icon: 'nfc',     finish: 'matte', color: '#e5dfd5' },
          { icon: 'battery', finish: 'metal', color: '#5d6572' }
        ]
      }
    },
    {
      name: 'Sand & Champagne',
      desc: 'Pískově bílá šňůrka se slonovinovými kapslemi a saténovým champagne titanem.',
      img: 'img/gallery-sand.jpg',
      dot: 'linear-gradient(135deg, #dfd9ce 50%, #c8b699 100%)',
      studio: {
        cord: '#cfc8bc',
        clasp: { finish: 'metal', color: '#d8c5a8' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#ece8e0' },
          { icon: 'nfc',     finish: 'matte', color: '#d6cfc2' },
          { icon: 'battery', finish: 'metal', color: '#d8c5a8' }
        ]
      }
    },
    {
      name: 'Cobalt & Copper',
      desc: 'Výrazná kobaltová šňůrka, ledově modrý senzor tepu a saténová broušená měď.',
      img: 'img/gallery-cobalt.jpg',
      dot: 'linear-gradient(135deg, #2153b5 50%, #c8764b 100%)',
      studio: {
        cord: '#1f4ea8',
        clasp: { finish: 'matte', color: '#2458bd' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#b4d4ef' },
          { icon: 'nfc',     finish: 'metal', color: '#d48258' },
          { icon: 'battery', finish: 'matte', color: '#1b345c' }
        ]
      }
    },
    {
      name: 'Signal Orange & Slate',
      desc: 'Signální oranžová gumička se sportovní dynamikou, grafitovým jádrem a titanem.',
      img: 'img/gallery-orange.jpg',
      dot: 'linear-gradient(135deg, #e25a1e 50%, #373e48 100%)',
      studio: {
        cord: '#d9541a',
        clasp: { finish: 'matte', color: '#373e48' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#eb6828' },
          { icon: 'nfc',     finish: 'metal', color: '#d8dce2' },
          { icon: 'battery', finish: 'matte', color: '#262b33' }
        ]
      }
    },
    {
      name: 'Mix & Match',
      desc: 'Důkaz, že se nemusíš držet jedné palety — černá šňůrka, modré jádro, terakota, titan a šalvěj.',
      img: 'img/gallery-mix.jpg',
      dot: 'conic-gradient(#1b345c 0 90deg, #c46241 90deg 180deg, #d8dce2 180deg 270deg, #9ac2aa 270deg 360deg)',
      studio: {
        cord: '#202328',
        clasp: { finish: 'matte', color: '#1c3762' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#c46241' },
          { icon: 'nfc',     finish: 'metal', color: '#d8dce2' },
          { icon: 'battery', finish: 'matte', color: '#9ac2aa' }
        ]
      }
    }
  ];

  /* ------------------------------------------------------------------------
     2. STUDIO DATA (Infinite colors, every slot & icon live in 3D!)
     ------------------------------------------------------------------------ */
  const ICON_DEFS = [
    { id: 'heart',   name: 'Tep & HRV',          weight: 2.5, batt: -1.5 },
    { id: 'nfc',     name: 'NFC platby',         weight: 2.0, batt: 0.0  },
    { id: 'sport',   name: 'Sport & pohyb',      weight: 2.2, batt: -0.8 },
    { id: 'battery', name: 'Baterie +',          weight: 3.2, batt: +7.0 },
    { id: 'temp',    name: 'Teplota / Voda',     weight: 2.1, batt: -0.6 },
    { id: 'blank',   name: 'Open Pod (vlastní)', weight: 1.8, batt: 0.0  },
    { id: 'none',    name: 'Prázdný slot',       weight: 0.0, batt: 0.0  }
  ];

  const SWATCHES_MATTE = [
    { name: 'Midnight Navy', hex: '#1b355e' },
    { name: 'Glacier Blue',  hex: '#a8cbe8' },
    { name: 'Obsidian',      hex: '#22262d' },
    { name: 'Graphite',      hex: '#3c434f' },
    { name: 'Forest Olive',  hex: '#315230' },
    { name: 'Sage Mint',     hex: '#9ac2aa' },
    { name: 'Terracotta',    hex: '#c46241' },
    { name: 'Signal Orange', hex: '#eb6828' },
    { name: 'Cobalt Blue',   hex: '#2458bd' },
    { name: 'Burgundy',      hex: '#7d2938' },
    { name: 'Sand Ivory',    hex: '#e5dfd5' },
    { name: 'Chalk White',   hex: '#f0eee9' }
  ];

  const SWATCHES_METAL = [
    { name: 'Stříbrný titan',  hex: '#dde1e7' },
    { name: 'Přírodní titan',  hex: '#b8bec7' },
    { name: 'Champagne',       hex: '#dec9a8' },
    { name: 'Broušená měď',    hex: '#d68258' },
    { name: 'Gunmetal',        hex: '#5d6572' },
    { name: 'Kobaltový titan', hex: '#5f87c9' }
  ];

  const STUDIO_PRESETS = {
    navy: GALLERY[0].studio,
    minimal: {
      cord: '#1c345a',
      clasp: { finish: 'matte', color: '#1b355e' },
      slots: [
        { icon: 'nfc',  finish: 'metal', color: '#dde1e7' },
        { icon: 'none', finish: 'matte', color: '#22262d' },
        { icon: 'none', finish: 'matte', color: '#22262d' }
      ]
    },
    olive: GALLERY[2].studio,
    cobalt: GALLERY[5].studio,
    orange: GALLERY[6].studio,
    mix: GALLERY[7].studio
  };

  /* ------------------------------------------------------------------------
     3. INFINITE ECOSYSTEM DATA (Core, Drops, Community Open-Hardware)
     ------------------------------------------------------------------------ */
  const ECOSYSTEM = {
    core: [
      { tag: 'Základ', title: 'Hlavní kapsle SKAPLAR', desc: 'Mozek celého náramku v zahnutém profilu. Řídí synchronizaci přes Bluetooth LE a napájí základní provoz.' },
      { tag: 'Biometrie', title: 'Tep & HRV', desc: 'Zapuštěný optický PPG senzor na hladké spodní straně hlídá srdeční tep, zátěž i variabilitu srdečního tepu.' },
      { tag: 'Bez baterie', title: 'NFC platby & přístup', desc: 'Pasivní bezkontaktní kapsle na placení, vstup do kanceláře, chytrý zámek nebo sdílení vizitky bez nabíjení.' },
      { tag: 'Pohyb', title: 'Sport & krokoměr', desc: 'Přesný 3osý akcelerometr pro kroky, běžeckou kadenci a tréninkové zóny bez těžkých sportovních hodinek.' },
      { tag: 'Regenerace', title: 'Teplota & spánek', desc: 'Sleduje kožní teplotní trend a klidové noční fáze v naprosté tmě bez jediného záblesku světla.' },
      { tag: 'Výdrž', title: 'Přídavná baterie +', desc: 'Když jedeš na týden mimo zásuvku, přiklapneš záložní článkovou kapsli a výdrž se zdvojnásobí.' }
    ],
    drops: [
      { tag: 'Připravovaný drop', title: 'Tichý haptický budík', desc: 'Jemné lineární zavibrování na zápěstí v lehké fázi spánku — probudí tě bez zvuku a bez buzení partnera.' },
      { tag: 'Připravovaný drop', title: 'Offline Passkey / FIDO2', desc: 'Hardwarový bezpečnostní klíč na ruce pro přihlášení k počítači, telefonu nebo krypto peněžence.' },
      { tag: 'Připravovaný drop', title: 'UV & sluneční index', desc: 'Mikrosenzor sledující celodenní dávku UV záření při běhu, na kole nebo na horách.' },
      { tag: 'Připravovaný drop', title: 'Find My lokátor', desc: 'Ultraúsporný čip kompatibilní se sítí Najít, díky kterému už nikdy neztratíš náramek ani batoh.' },
      { tag: 'Připravovaný drop', title: 'AI hlasová poznámka', desc: 'Jedno skryté stisknutí kapsle zaznamená krátkou myšlenku na cestě a přepíše ji do poznámek.' },
      { tag: 'Připravovaný drop', title: 'Barometr & výškoměr', desc: 'Sledování nastoupaných metrů a změn tlaku pro trailový běh, turistiku a skialpy.' }
    ],
    community: [
      { tag: 'Open Pod · 3D tisk', title: 'Vlastní čip do fitka / práce', desc: 'Vytiskni prázdnou Open Pod skořepinu a zacvakni dovnitř libovolný 13,56 MHz nebo 125 kHz přístupový čip.' },
      { tag: 'Open Pod · 3D tisk', title: 'NTAG215 automatizace', desc: 'Obyčejná samolepka NTAG za pár korun uvnitř vlastní kapsle spustí Apple Zkratky, Spotify nebo chytrou domácnost.' },
      { tag: 'Open Pod · Hardware', title: 'Vlastní mini PCB / ESP32', desc: 'Standardizovaný vnitřní prostor 8 × 8 × 2,8 mm a publikovaný CAD krok za krokem pro tvůrce elektroniky.' },
      { tag: 'Open Pod · Design', title: 'Vlastní materiály a barvy', desc: 'Dřevo, průsvitný resin, karbonový filament nebo rytina vlastního monogramu — geometrie Clamshell 360° zůstává stejná.' },
      { tag: 'Komunita', title: 'Hlasování o dalším dropu', desc: 'Každý měsíc vybírá komunita waitlistu, který další oficiální senzor pustíme do výroby jako první.' },
      { tag: 'Open Pod · Specifikace', title: 'Sdílená knihovna modelů', desc: 'Hotové remixy krytů, textur i vložek zdarma ke stažení ve formátech STL, STEP a 3MF.' }
    ]
  };

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  const state = {
    galleryIdx: 0,
    mechStep: 0,
    mechAutoTimer: null,
    activePart: 'cord', // 'cord' | 'clasp' | 'slot0' | 'slot1' | 'slot2'
    studio: JSON.parse(JSON.stringify(GALLERY[0].studio)),
    ecoCat: 'core',
    wristSize: 'M'
  };

  /* ------------------------------------------------------------------------
     THEME TOGGLE (DARK <-> LIGHT)
     ------------------------------------------------------------------------ */
  function syncThemeUI() {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    const txt = $('#themeTxt');
    const meta = $('meta[name="theme-color"]');
    if (txt) txt.textContent = theme === 'dark' ? 'Světlý' : 'Tmavý';
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
  }

  function initTheme() {
    syncThemeUI();
    const btn = $('#themeToggle');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('skaplar-theme', next); } catch (e) {}
      syncThemeUI();
    });
  }

  /* ------------------------------------------------------------------------
     NAV MOBILE BURGER & ACTIVE SECTION SPY
     ------------------------------------------------------------------------ */
  function initNav() {
    const burger = $('#navBurger');
    const links = $('#navLinks');
    if (burger && links) {
      burger.addEventListener('click', () => {
        const open = links.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', String(open));
      });
      links.addEventListener('click', (e) => {
        if (e.target.closest('a')) {
          links.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    const navAnchors = $$('#navLinks a[href^="#"]');
    const secs = navAnchors.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    if ('IntersectionObserver' in window && secs.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            const id = `#${en.target.id}`;
            navAnchors.forEach((a) => a.classList.toggle('is-current', a.getAttribute('href') === id));
          });
        },
        { rootMargin: '-32% 0px -56% 0px' }
      );
      secs.forEach((s) => io.observe(s));
    }
  }

  /* ------------------------------------------------------------------------
     8-BRACELET CLASP-FREE SHOWCASE CAROUSEL (#galerie)
     ------------------------------------------------------------------------ */
  function setGalleryIndex(idx) {
    const n = GALLERY.length;
    state.galleryIdx = ((idx % n) + n) % n;
    const item = GALLERY[state.galleryIdx];

    const stage = $('#galleryStage');
    const img = $('#galleryImg');
    const nameEl = $('#galleryName');
    const descEl = $('#galleryDesc');
    const countEl = $('#galleryCount');

    if (nameEl) nameEl.textContent = item.name;
    if (descEl) descEl.textContent = item.desc;
    if (countEl) countEl.textContent = `${state.galleryIdx + 1} / ${n}`;

    $$('#galleryDots .color-dot').forEach((d, i) => {
      d.classList.toggle('is-active', i === state.galleryIdx);
      d.setAttribute('aria-selected', String(i === state.galleryIdx));
    });

    if (img && stage && img.getAttribute('src') !== item.img) {
      stage.classList.add('is-fading');
      const pre = new Image();
      pre.onload = () => {
        img.src = item.img;
        img.alt = `SKAPLAR — ${item.name}`;
        requestAnimationFrame(() => stage.classList.remove('is-fading'));
      };
      pre.onerror = () => {
        img.src = item.img;
        stage.classList.remove('is-fading');
      };
      pre.src = item.img;
    }
  }

  function initGallery() {
    const dotsWrap = $('#galleryDots');
    if (dotsWrap) {
      dotsWrap.innerHTML = GALLERY.map((g, i) => `
        <button class="color-dot ${i === 0 ? 'is-active' : ''}"
                type="button"
                role="tab"
                aria-selected="${i === 0}"
                aria-label="${g.name}"
                title="${g.name}"
                data-gal-idx="${i}"
                style="background:${g.dot};"></button>
      `).join('');

      dotsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-gal-idx]');
        if (btn) setGalleryIndex(Number(btn.dataset.galIdx));
      });
    }

    const prev = $('#galleryPrev');
    const next = $('#galleryNext');
    if (prev) prev.addEventListener('click', () => setGalleryIndex(state.galleryIdx - 1));
    if (next) next.addEventListener('click', () => setGalleryIndex(state.galleryIdx + 1));

    const toStudio = $('#galleryToStudio');
    if (toStudio) {
      toStudio.addEventListener('click', () => {
        const item = GALLERY[state.galleryIdx];
        state.studio = JSON.parse(JSON.stringify(item.studio));
        syncStudioUI();
        renderStudioCanvas();
        showToast(`Načteno ve Studiu: ${item.name}`);
        const target = $('#studio');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  /* ------------------------------------------------------------------------
     CLAMSHELL 360° INTERACTIVE VIEWER (#nacvaknuti)
     ------------------------------------------------------------------------ */
  function setMechStep(idx) {
    const step = Math.max(0, Math.min(2, Number(idx) || 0));
    state.mechStep = step;
    $$('[data-mech-img]').forEach((img) => img.classList.toggle('is-active', Number(img.dataset.mechImg) === step));
    $$('[data-mech-step]').forEach((btn) => btn.classList.toggle('is-active', Number(btn.dataset.mechStep) === step));
    const slider = $('#mechSlider');
    if (slider && Number(slider.value) !== step) slider.value = String(step);
  }

  function stopMechAuto() {
    if (state.mechAutoTimer) {
      clearInterval(state.mechAutoTimer);
      state.mechAutoTimer = null;
    }
    const btn = $('#mechAutoBtn');
    if (btn) btn.textContent = 'Přehrát zaklapnutí ›';
  }

  function initClamshell() {
    const slider = $('#mechSlider');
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
    const autoBtn = $('#mechAutoBtn');
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        if (state.mechAutoTimer) {
          stopMechAuto();
          return;
        }
        autoBtn.textContent = 'Zastavit ukázku';
        let s = 0;
        setMechStep(0);
        state.mechAutoTimer = setInterval(() => {
          s = (s + 1) % 3;
          setMechStep(s);
        }, 1200);
      });
    }
  }

  /* ------------------------------------------------------------------------
     LIVE 3D RAYTRACED MULTI-PASS COMPOSITOR STUDIO (#studio)
     ------------------------------------------------------------------------ */
  const imgCache = new Map();
  function loadStudioImage(filename) {
    const src = `img/studio/${filename}`;
    if (imgCache.has(src)) return imgCache.get(src);
    const p = new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
    imgCache.set(src, p);
    return p;
  }

  const offCanvas = document.createElement('canvas');
  offCanvas.width = 570;
  offCanvas.height = 428;
  const offCtx = offCanvas.getContext('2d', { willReadFrequently: true });

  function hexToRgb01(hex) {
    const h = (hex || '#1b355e').replace('#', '');
    const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    return [
      parseInt(v.slice(0, 2), 16) / 255,
      parseInt(v.slice(2, 4), 16) / 255,
      parseInt(v.slice(4, 6), 16) / 255
    ];
  }

  // Exact pixel-level Cycles PBR tinting (Diffuse * Color + Specular Highlight) -> ZERO halos!
  function drawTintedLayer(mainCtx, diffImg, specImg, hexColor, liftGain, specGain) {
    const W = 570, H = 428;
    offCtx.clearRect(0, 0, W, H);
    offCtx.drawImage(diffImg, 0, 0, W, H);
    const dData = offCtx.getImageData(0, 0, W, H);
    const px = dData.data;

    let sPx = null;
    if (specImg && specGain > 0) {
      offCtx.clearRect(0, 0, W, H);
      offCtx.drawImage(specImg, 0, 0, W, H);
      sPx = offCtx.getImageData(0, 0, W, H).data;
    }

    const [cr, cg, cb] = hexToRgb01(hexColor);
    for (let i = 0; i < px.length; i += 4) {
      const a = px[i + 3];
      if (a === 0) continue;

      let r = Math.min(255, px[i]     * liftGain) * cr;
      let g = Math.min(255, px[i + 1] * liftGain) * cg;
      let b = Math.min(255, px[i + 2] * liftGain) * cb;

      if (sPx) {
        r = Math.min(255, r + sPx[i]     * specGain);
        g = Math.min(255, g + sPx[i + 1] * specGain);
        b = Math.min(255, b + sPx[i + 2] * specGain);
      }

      px[i]     = r;
      px[i + 1] = g;
      px[i + 2] = b;
    }

    offCtx.putImageData(dData, 0, 0);
    mainCtx.drawImage(offCanvas, 0, 0);
  }

  let renderToken = 0;
  async function renderStudioCanvas() {
    const canvas = $('#studioCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const token = ++renderToken;

    const st = state.studio;
    const tasks = [
      loadStudioImage('cord_diff.png'),
      loadStudioImage('cord_spec.png'),
      loadStudioImage(st.clasp.finish === 'metal' ? 'clasp_metal.png' : 'clasp_diff.png'),
      st.clasp.finish === 'metal' ? Promise.resolve(null) : loadStudioImage('clasp_spec.png')
    ];

    const slotJobs = [];
    for (let s = 0; s < 3; s++) {
      const slot = st.slots[s];
      if (slot.icon === 'none') {
        slotJobs.push(null);
      } else {
        const num = s + 1;
        const baseFile = `pod_s${num}_${slot.icon}_${slot.finish === 'metal' ? 'metal' : 'diff'}.png`;
        const specFile = slot.finish === 'metal' ? null : `pod_s${num}_spec.png`;
        slotJobs.push({
          slot,
          baseP: loadStudioImage(baseFile),
          specP: specFile ? loadStudioImage(specFile) : Promise.resolve(null)
        });
      }
    }

    try {
      const [cordDiff, cordSpec, claspBase, claspSpec] = await Promise.all(tasks);
      const loadedSlots = await Promise.all(
        slotJobs.map((j) => (j ? Promise.all([j.baseP, j.specP]) : Promise.resolve(null)))
      );
      if (token !== renderToken) return; // Superseded by newer click

      ctx.clearRect(0, 0, 570, 428);

      // 1. Bare 360° braided elastic cord (NO rear magnetic clasp!)
      drawTintedLayer(ctx, cordDiff, cordSpec, st.cord, 1.15, 0.28);

      // 2. Top SKAPLAR Core Clasp
      drawTintedLayer(
        ctx,
        claspBase,
        claspSpec,
        st.clasp.color,
        st.clasp.finish === 'metal' ? 1.05 : 1.12,
        st.clasp.finish === 'metal' ? 0 : 0.45
      );

      // 3. Individual Clamshell Pods (Slot 1, 2, 3)
      for (let s = 0; s < 3; s++) {
        const pair = loadedSlots[s];
        if (!pair) continue;
        const slot = st.slots[s];
        const isMetal = slot.finish === 'metal';
        drawTintedLayer(
          ctx,
          pair[0],
          pair[1],
          slot.color,
          isMetal ? 1.06 : 1.10,
          isMetal ? 0 : 0.40
        );
      }
    } catch (err) {
      // Keep previous frame gracefully on transient error
    }
  }

  function getActivePartObj() {
    if (state.activePart === 'cord') return { type: 'cord', color: state.studio.cord, finish: 'matte' };
    if (state.activePart === 'clasp') return { type: 'clasp', ...state.studio.clasp };
    const idx = Number(state.activePart.replace('slot', ''));
    return { type: 'slot', idx, ...state.studio.slots[idx] };
  }

  function getIconDef(id) {
    return ICON_DEFS.find((d) => d.id === id) || ICON_DEFS[0];
  }

  function syncStudioUI() {
    const st = state.studio;
    const part = getActivePartObj();

    // 1. Part tabs
    const tabsWrap = $('#partTabs');
    if (tabsWrap) {
      const tabDefs = [
        { id: 'cord',  label: 'Gumička',  dot: st.cord },
        { id: 'clasp', label: 'Jádro',    dot: st.clasp.color },
        { id: 'slot0', label: `Kapsle 1`, dot: st.slots[0].icon === 'none' ? 'transparent' : st.slots[0].color },
        { id: 'slot1', label: `Kapsle 2`, dot: st.slots[1].icon === 'none' ? 'transparent' : st.slots[1].color },
        { id: 'slot2', label: `Kapsle 3`, dot: st.slots[2].icon === 'none' ? 'transparent' : st.slots[2].color }
      ];
      tabsWrap.innerHTML = tabDefs.map((t) => `
        <button class="part-tab ${t.id === state.activePart ? 'is-active' : ''}"
                type="button" role="tab" aria-selected="${t.id === state.activePart}"
                data-part="${t.id}">
          <span class="part-tab__dot" style="background:${t.dot};"></span>
          ${t.label}
        </button>
      `).join('');
    }

    const partDesc = $('#activePartDesc');
    if (partDesc) {
      const map = {
        cord: 'Pletená 4,6mm pružná gumička',
        clasp: 'Hlavní jádro SKAPLAR (Bluetooth & baterie)',
        slot0: `Pozice 1 · ${getIconDef(st.slots[0].icon).name}`,
        slot1: `Pozice 2 · ${getIconDef(st.slots[1].icon).name}`,
        slot2: `Pozice 3 · ${getIconDef(st.slots[2].icon).name}`
      };
      partDesc.textContent = map[state.activePart] || '';
    }

    // 2. Icon selector (only for slots 1..3)
    const iconGroup = $('#iconGroup');
    const iconChoices = $('#iconChoices');
    const iconLbl = $('#activeIconLabel');
    if (iconGroup && iconChoices) {
      if (part.type === 'slot') {
        iconGroup.style.display = 'block';
        if (iconLbl) iconLbl.textContent = getIconDef(part.icon).name;
        iconChoices.innerHTML = ICON_DEFS.map((ic) => `
          <button class="icon-choice ${part.icon === ic.id ? 'is-active' : ''}"
                  type="button" data-pick-icon="${ic.id}">
            ${ic.name}
          </button>
        `).join('');
      } else {
        iconGroup.style.display = 'none';
      }
    }

    // 3. Finish selector (for clasp and non-empty slots)
    const finishGroup = $('#finishGroup');
    const showFinish = (part.type === 'clasp') || (part.type === 'slot' && part.icon !== 'none');
    if (finishGroup) {
      finishGroup.style.display = showFinish ? 'block' : 'none';
      $$('#finishSeg .finish-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.finish === part.finish);
      });
    }

    // 4. Palette + unlimited native custom color picker
    const colorGroup = $('#colorGroup');
    const paletteRow = $('#paletteRow');
    const hexLabel = $('#activeColorHex');
    const hideColor = part.type === 'slot' && part.icon === 'none';

    if (colorGroup) colorGroup.style.display = hideColor ? 'none' : 'block';
    if (hexLabel) hexLabel.textContent = part.color.toUpperCase();

    if (paletteRow && !hideColor) {
      const list = part.finish === 'metal' ? SWATCHES_METAL : SWATCHES_MATTE;
      paletteRow.innerHTML = list.map((sw) => `
        <button class="swatch-btn ${part.color.toLowerCase() === sw.hex.toLowerCase() ? 'is-active' : ''}"
                type="button"
                title="${sw.name}"
                aria-label="${sw.name}"
                data-swatch-hex="${sw.hex}"
                style="background:${sw.hex};"></button>
      `).join('') + `
        <label class="custom-color-wrap" title="Vybrat libovolnou vlastní barvu">
          <input type="color" id="customColorInput" value="${part.color}" aria-label="Vlastní barva">
          <span>Vlastní barva</span>
        </label>
      `;

      const picker = $('#customColorInput');
      if (picker) {
        picker.addEventListener('input', () => applyPartColor(picker.value, false));
      }
    }

    // 5. Telemetry & Waitlist summary sync (ZERO prices!)
    const activeSlots = st.slots.filter((s) => s.icon !== 'none');
    const totalPods = 1 + activeSlots.length;
    const weight = Math.round(2.5 + 9.0 + activeSlots.reduce((acc, s) => acc + getIconDef(s.icon).weight, 0));
    const batt = Math.max(4, Math.round(8.5 + activeSlots.reduce((acc, s) => acc + getIconDef(s.icon).batt, 0)));

    const cEl = $('#stCount');
    const wEl = $('#stWeight');
    const bEl = $('#stBattery');
    if (cEl) cEl.textContent = `${totalPods} ${totalPods === 1 ? 'kapsle' : 'kapsle'}`;
    if (wEl) wEl.textContent = `~${weight} g`;
    if (bEl) bEl.textContent = `${batt} dní`;

    const wlChips = $('#wlBuildChips');
    if (wlChips) {
      const chips = [
        { label: `Gumička`, color: st.cord },
        { label: `Jádro SKAPLAR (${st.clasp.finish === 'metal' ? 'titan' : 'mat'})`, color: st.clasp.color },
        ...activeSlots.map((s) => ({
          label: `${getIconDef(s.icon).name} (${s.finish === 'metal' ? 'titan' : 'mat'})`,
          color: s.color
        }))
      ];
      wlChips.innerHTML = chips.map((ch) => `
        <span class="wl-chip"><i style="background:${ch.color};"></i>${ch.label}</span>
      `).join('');
    }
  }

  function applyPartColor(hex, reRenderSwatches = true) {
    if (state.activePart === 'cord') state.studio.cord = hex;
    else if (state.activePart === 'clasp') state.studio.clasp.color = hex;
    else {
      const idx = Number(state.activePart.replace('slot', ''));
      state.studio.slots[idx].color = hex;
    }
    const hexLabel = $('#activeColorHex');
    if (hexLabel) hexLabel.textContent = hex.toUpperCase();
    if (reRenderSwatches) syncStudioUI();
    renderStudioCanvas();
  }

  function randomizeStudio() {
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const icons = ['heart', 'nfc', 'sport', 'battery', 'temp', 'blank'];
    const randSlot = () => {
      const isMetal = Math.random() < 0.32;
      return {
        icon: pick(icons),
        finish: isMetal ? 'metal' : 'matte',
        color: pick(isMetal ? SWATCHES_METAL : SWATCHES_MATTE).hex
      };
    };
    const claspMetal = Math.random() < 0.25;
    state.studio = {
      cord: pick(SWATCHES_MATTE).hex,
      clasp: {
        finish: claspMetal ? 'metal' : 'matte',
        color: pick(claspMetal ? SWATCHES_METAL : SWATCHES_MATTE).hex
      },
      slots: [randSlot(), randSlot(), randSlot()]
    };
  }

  function initStudio() {
    syncStudioUI();
    renderStudioCanvas();

    // Part tabs
    const tabsWrap = $('#partTabs');
    if (tabsWrap) {
      tabsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-part]');
        if (!btn) return;
        state.activePart = btn.dataset.part;
        syncStudioUI();
      });
    }

    // Icon pick
    const iconWrap = $('#iconChoices');
    if (iconWrap) {
      iconWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pick-icon]');
        if (!btn || !state.activePart.startsWith('slot')) return;
        const idx = Number(state.activePart.replace('slot', ''));
        state.studio.slots[idx].icon = btn.dataset.pickIcon;
        syncStudioUI();
        renderStudioCanvas();
      });
    }

    // Finish switch
    const finishSeg = $('#finishSeg');
    if (finishSeg) {
      finishSeg.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-finish]');
        if (!btn) return;
        const fin = btn.dataset.finish;
        const defaultCol = fin === 'metal' ? '#dde1e7' : '#a8cbe8';
        if (state.activePart === 'clasp') {
          state.studio.clasp.finish = fin;
          state.studio.clasp.color = defaultCol;
        } else if (state.activePart.startsWith('slot')) {
          const idx = Number(state.activePart.replace('slot', ''));
          state.studio.slots[idx].finish = fin;
          state.studio.slots[idx].color = defaultCol;
        }
        syncStudioUI();
        renderStudioCanvas();
      });
    }

    // Swatch click
    const paletteRow = $('#paletteRow');
    if (paletteRow) {
      paletteRow.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-swatch-hex]');
        if (!btn) return;
        applyPartColor(btn.dataset.swatchHex, true);
      });
    }

    // Working presets
    const presetsWrap = $('#studioPresets');
    if (presetsWrap) {
      presetsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-studio-preset]');
        if (!btn) return;
        const key = btn.dataset.studioPreset;
        $$('#studioPresets .studio-preset').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (key === 'random') {
          randomizeStudio();
          showToast('Namíchána nová barevná kombinace');
        } else if (STUDIO_PRESETS[key]) {
          state.studio = JSON.parse(JSON.stringify(STUDIO_PRESETS[key]));
          showToast(`Načtena kombinace: ${btn.textContent.trim()}`);
        }
        syncStudioUI();
        renderStudioCanvas();
      });
    }

    // Copy custom build summary
    const copyBtn = $('#copyBuildBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const st = state.studio;
        const active = st.slots.filter((s) => s.icon !== 'none')
          .map((s) => `${getIconDef(s.icon).name} (${s.color})`)
          .join(' + ');
        const txt = `SKAPLAR Studio — Gumička ${st.cord} · Jádro ${st.clasp.color} · ${active || 'Jen jádro'} · skaplar.com`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(
            () => showToast('Sestava zkopírována do schránky'),
            () => showToast('Sestava připravena ve waitlistu')
          );
        } else {
          showToast('Sestava připravena ve waitlistu');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     INFINITE ECOSYSTEM TABS (#kapsle)
     ------------------------------------------------------------------------ */
  function renderEcoGrid() {
    const grid = $('#ecoGrid');
    if (!grid) return;
    const list = ECOSYSTEM[state.ecoCat] || ECOSYSTEM.core;
    grid.innerHTML = list.map((item) => `
      <article class="eco-item">
        <div class="eco-item__tag">${item.tag}</div>
        <h3>${item.title}</h3>
        <p>${item.desc}</p>
      </article>
    `).join('');
  }

  function initEcosystem() {
    renderEcoGrid();
    const tabs = $('#ecoTabs');
    if (!tabs) return;
    tabs.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-eco-cat]');
      if (!btn) return;
      state.ecoCat = btn.dataset.ecoCat;
      $$('#ecoTabs .eco-tab').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderEcoGrid();
    });
  }

  /* ------------------------------------------------------------------------
     WAITLIST FORM (ZERO PRICES)
     ------------------------------------------------------------------------ */
  function initWaitlist() {
    const form = $('#waitlistForm');
    const done = $('#waitlistDone');
    const sizes = $('#wristSizes');
    const editBtn = $('#wlEditBtn');
    const codeEl = $('#wlCode');
    const doneTxt = $('#wlDoneText');

    if (sizes) {
      sizes.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-size]');
        if (!btn) return;
        state.wristSize = btn.dataset.size;
        $$('#wristSizes .size-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    }

    const showConfirmed = (entry) => {
      if (!form || !done) return;
      form.style.display = 'none';
      done.classList.add('is-visible');
      if (codeEl) codeEl.textContent = `Zápis #${entry.code}`;
      if (doneTxt) {
        doneTxt.textContent = `Uložili jsme ${entry.email} (velikost ${entry.size}, gumička ${entry.cord}, kapsle: ${entry.mods}). Ozveme se před spuštěním první série.`;
      }
    };

    try {
      const saved = JSON.parse(localStorage.getItem('skaplar-waitlist-v4') || 'null');
      if (saved && saved.email && saved.code) showConfirmed(saved);
    } catch (e) {}

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailIn = $('#wlEmail');
        const ideaIn = $('#wlIdea');
        const email = (emailIn ? emailIn.value : '').trim();
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showToast('Zadej prosím platný e-mail.');
          if (emailIn) emailIn.focus();
          return;
        }
        const mods = state.studio.slots
          .filter((s) => s.icon !== 'none')
          .map((s) => getIconDef(s.icon).name)
          .join(', ') || 'Jen hlavní jádro';
        const entry = {
          code: 'SKP-' + String(Math.floor(1000 + Math.random() * 9000)),
          email,
          size: state.wristSize,
          cord: state.studio.cord,
          mods,
          idea: (ideaIn ? ideaIn.value : '').trim(),
          ts: Date.now()
        };
        try { localStorage.setItem('skaplar-waitlist-v4', JSON.stringify(entry)); } catch (err) {}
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
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    els.forEach((el) => io.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNav();
    initGallery();
    initClamshell();
    initStudio();
    initEcosystem();
    initWaitlist();
    initReveal();
  });
})();
