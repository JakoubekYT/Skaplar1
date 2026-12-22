/* ==========================================================================
   SKAPLAR V4.1 — Apple-Style Hardware Site + 60fps Live 3D Studio Engine
   - Authentic SKAPLAR color combinations ONLY (from user photos & Blender scene)
   - Clasp-free continuous braided elastic loop, zero prices
   - Preloaded instant Gallery carousel (click, keyboard arrows & mobile swipe)
   - Pixel-cached <2ms Raytraced Cycles Multi-Pass Studio + reliable Náhodná ✦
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
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2300);
  }

  /* ------------------------------------------------------------------------
     1. AUTHENTIC SKAPLAR COLOR COMBINATIONS (Clasp-free Blender renders!)
     ------------------------------------------------------------------------ */
  const GALLERY = [
    {
      name: 'Midnight Navy & Glacier',
      desc: 'Tmavě modrá pletená gumička, ledově modrý tep, broušený titan NFC a hluboká modrá baterie.',
      img: 'img/gallery-navy.jpg',
      imgLight: 'img/gallery-navy-light.jpg',
      dot: 'linear-gradient(135deg, #1b345c 50%, #a9cce8 100%)',
      studio: {
        cord: '#1c345a',
        clasp: { finish: 'matte', color: '#1b355e' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#a8cbe8' },
          { icon: 'nfc',     finish: 'metal', color: '#dde1e7' },
          { icon: 'battery', finish: 'matte', color: '#162b4d' }
        ]
      }
    },
    {
      name: 'Stealth Black',
      desc: 'Celočerná pružná gumička s antracitovými kapslemi a tmavým broušeným gunmetalem.',
      img: 'img/gallery-stealth.jpg',
      imgLight: 'img/gallery-stealth-light.jpg',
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
      name: 'Stealth Black & Olive',
      desc: 'Olivově zelená pletená gumička, šalvějová biometrie, broušený titan a matný antracit.',
      img: 'img/gallery-olive.jpg',
      imgLight: 'img/gallery-olive-light.jpg',
      dot: 'linear-gradient(135deg, #2e4c2d 50%, #9ac2aa 100%)',
      studio: {
        cord: '#315230',
        clasp: { finish: 'matte', color: '#395a38' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#9ac2aa' },
          { icon: 'nfc',     finish: 'metal', color: '#dde1e7' },
          { icon: 'battery', finish: 'matte', color: '#373e48' }
        ]
      }
    },
    {
      name: 'Terracotta & Desert Clay',
      desc: 'Teplá terakotová gumička s kapslemi v odstínech pálené hlíny, slonoviny a tmavého grafitu.',
      img: 'img/gallery-terracotta.jpg',
      imgLight: 'img/gallery-terracotta-light.jpg',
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
      name: 'Minimal White & Light Stone',
      desc: 'Krémově bílá pletená gumička, křídově matné kamenné kapsle a saténový champagne titan.',
      img: 'img/gallery-sand.jpg',
      imgLight: 'img/gallery-sand-light.jpg',
      dot: 'linear-gradient(135deg, #dfd9ce 50%, #c8b699 100%)',
      studio: {
        cord: '#cfc8bc',
        clasp: { finish: 'metal', color: '#dec9a8' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#ece8e0' },
          { icon: 'nfc',     finish: 'matte', color: '#d6cfc2' },
          { icon: 'battery', finish: 'metal', color: '#dec9a8' }
        ]
      }
    },
    {
      name: 'Deep Navy & Cobalt',
      desc: 'Kobaltová pletená gumička, ledově modrý senzor tepu, tlumená měď a námořnická modrá.',
      img: 'img/gallery-cobalt.jpg',
      imgLight: 'img/gallery-cobalt-light.jpg',
      dot: 'linear-gradient(135deg, #2153b5 50%, #c8764b 100%)',
      studio: {
        cord: '#1f4ea8',
        clasp: { finish: 'matte', color: '#2458bd' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#b4d4ef' },
          { icon: 'nfc',     finish: 'metal', color: '#d68258' },
          { icon: 'battery', finish: 'matte', color: '#1b345c' }
        ]
      }
    },
    {
      name: 'Burgundy & Dusty Rose',
      desc: 'Hluboká vínová gumička se sametově růžovou kapslí a saténovým champagne titanem.',
      img: 'img/gallery-burgundy.jpg',
      imgLight: 'img/gallery-burgundy-light.jpg',
      dot: 'linear-gradient(135deg, #7d2938 50%, #c96d75 100%)',
      studio: {
        cord: '#6c222f',
        clasp: { finish: 'matte', color: '#7d2938' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#8f3040' },
          { icon: 'nfc',     finish: 'matte', color: '#c46c74' },
          { icon: 'battery', finish: 'metal', color: '#dec9a8' }
        ]
      }
    },
    {
      name: 'Vlastní kombinace',
      desc: 'Barvy nemusíš sjednocovat — černá gumička, modré jádro, pálená hlína, titan a šalvěj.',
      img: 'img/gallery-mix.jpg',
      imgLight: 'img/gallery-mix-light.jpg',
      dot: 'conic-gradient(#1b345c 0 90deg, #c46241 90deg 180deg, #dde1e7 180deg 270deg, #9ac2aa 270deg 360deg)',
      studio: {
        cord: '#202328',
        clasp: { finish: 'matte', color: '#1c3762' },
        slots: [
          { icon: 'heart',   finish: 'matte', color: '#c46241' },
          { icon: 'nfc',     finish: 'metal', color: '#dde1e7' },
          { icon: 'battery', finish: 'matte', color: '#9ac2aa' }
        ]
      }
    }
  ];

  /* ------------------------------------------------------------------------
     2. STUDIO DATA (Authentic SKAPLAR palette + unlimited custom color picker)
     ------------------------------------------------------------------------ */
  const ICON_DEFS = [
    { id: 'heart',   name: 'Tep & HRV',      short: 'Tep',     weight: 2.5, batt: -1.5 },
    { id: 'nfc',     name: 'NFC platby',     short: 'NFC',     weight: 2.0, batt: 0.0  },
    { id: 'sport',   name: 'Sport & pohyb',  short: 'Sport',   weight: 2.2, batt: -0.8 },
    { id: 'battery', name: 'Baterie +',      short: 'Baterie', weight: 3.2, batt: +7.0 },
    { id: 'temp',    name: 'Teplota / Voda', short: 'Teplota', weight: 2.1, batt: -0.6 },
    { id: 'none',    name: 'Prázdný slot',   short: 'Prázdný', weight: 0.0, batt: 0.0  }
  ];

  const SWATCHES_MATTE = [
    { name: 'Midnight Navy',  hex: '#1b355e' },
    { name: 'Glacier Blue',   hex: '#a8cbe8' },
    { name: 'Deep Cobalt',    hex: '#2458bd' },
    { name: 'Stealth Black',  hex: '#202328' },
    { name: 'Anthracite',     hex: '#3b424d' },
    { name: 'Forest Olive',   hex: '#315230' },
    { name: 'Sage',           hex: '#9ac2aa' },
    { name: 'Terracotta',     hex: '#b85636' },
    { name: 'Burgundy',       hex: '#7d2938' },
    { name: 'Dusty Rose',     hex: '#c46c74' },
    { name: 'Desert Sand',    hex: '#d6cfc2' },
    { name: 'Minimal White',  hex: '#ece8e0' }
  ];

  const SWATCHES_METAL = [
    { name: 'Stříbrný titan', hex: '#dde1e7' },
    { name: 'Champagne',      hex: '#dec9a8' },
    { name: 'Tlumená měď',    hex: '#d68258' },
    { name: 'Gunmetal',       hex: '#5d6572' }
  ];

  const STUDIO_PRESETS = {
    navy: GALLERY[0].studio,
    minimal: {
      cord: '#1c345a',
      clasp: { finish: 'matte', color: '#1b355e' },
      slots: [
        { icon: 'nfc',  finish: 'metal', color: '#dde1e7' },
        { icon: 'none', finish: 'matte', color: '#202328' },
        { icon: 'none', finish: 'matte', color: '#202328' }
      ]
    },
    olive: GALLERY[2].studio,
    terracotta: GALLERY[3].studio,
    sand: GALLERY[4].studio,
    cobalt: GALLERY[5].studio,
    burgundy: GALLERY[6].studio
  };

  /* ------------------------------------------------------------------------
     3. INFINITE ECOSYSTEM DATA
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
    ]
  };

  /* ------------------------------------------------------------------------
     STATE
     ------------------------------------------------------------------------ */
  const state = {
    galleryIdx: 0,
    mechStep: 0,
    mechAutoTimer: null,
    activePart: 'cord',
    studio: JSON.parse(JSON.stringify(GALLERY[0].studio)),
    ecoCat: 'core',
    wristSize: 'M'
  };

  /* ------------------------------------------------------------------------
     THEME TOGGLE (DARK <-> APPLE LIGHT MODE + SEAMLESS HERO VIDEO SWITCH)
     ------------------------------------------------------------------------ */
  function syncHeroVideoForTheme(theme) {
    const video = $('#heroVideo');
    if (!video) return;
    const isLight = theme === 'light';
    const nextSrc = isLight ? video.dataset.srcLight : video.dataset.srcDark;
    const nextPoster = isLight ? video.dataset.posterLight : video.dataset.posterDark;
    if (!nextSrc) return;

    if (nextPoster) video.setAttribute('poster', nextPoster);

    const sourceEl = video.querySelector('source');
    const curSrc = (sourceEl && sourceEl.getAttribute('src')) || video.getAttribute('src') || '';
    if (curSrc === nextSrc) return;

    const prevTime = Number.isFinite(video.currentTime) ? video.currentTime : 0;
    const wasPaused = video.paused;

    if (sourceEl) {
      sourceEl.setAttribute('src', nextSrc);
    } else {
      video.setAttribute('src', nextSrc);
    }

    const restorePlayback = () => {
      if (prevTime > 0 && Number.isFinite(video.duration) && video.duration > 0) {
        try {
          video.currentTime = prevTime % video.duration;
        } catch (e) {}
      }
      if (!wasPaused) {
        video.play().catch(() => {});
      }
    };

    video.addEventListener('loadedmetadata', restorePlayback, { once: true });
    video.load();
    if (!wasPaused) {
      video.play().catch(() => {});
    }
  }

  function isLightTheme() {
    return (document.documentElement.getAttribute('data-theme') || 'dark') === 'light';
  }

  function getGallerySrc(item) {
    return isLightTheme() && item.imgLight ? item.imgLight : item.img;
  }

  function syncThemedImages(theme) {
    const isLight = theme === 'light';
    $$('img[data-src-dark][data-src-light]').forEach((img) => {
      const target = isLight ? img.dataset.srcLight : img.dataset.srcDark;
      if (target && img.getAttribute('src') !== target) {
        img.setAttribute('src', target);
      }
    });

    const galImg = $('#galleryImg');
    const item = GALLERY[state.galleryIdx];
    if (galImg && item) {
      const target = getGallerySrc(item);
      if (galImg.getAttribute('src') !== target) {
        galImg.setAttribute('src', target);
      }
    }
  }

  function syncThemeUI() {
    const theme = document.documentElement.getAttribute('data-theme') || 'dark';
    const isLight = theme === 'light';
    const txt = $('#themeTxt');
    const btn = $('#themeToggle');
    const meta = $('meta[name="theme-color"]');

    if (txt) txt.textContent = isLight ? 'Tmavý' : 'Světlý';
    if (btn) btn.setAttribute('aria-pressed', String(isLight));
    if (meta) meta.setAttribute('content', isLight ? '#ffffff' : '#000000');

    syncHeroVideoForTheme(theme);
    syncThemedImages(theme);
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
      showToast(next === 'light' ? 'Přepnuto na světlý režim' : 'Přepnuto na tmavý režim');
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
     GALLERY CAROUSEL (Preloaded, Instant, Keyboard & Mobile Touch Swipe!)
     ------------------------------------------------------------------------ */
  const galleryPreload = new Map();

  function preloadGallery() {
    const activeFirst = isLightTheme();
    GALLERY.forEach((item) => {
      const primary = activeFirst ? item.imgLight : item.img;
      const secondary = activeFirst ? item.img : item.imgLight;
      [primary, secondary].forEach((src) => {
        if (!src || galleryPreload.has(src)) return;
        const im = new Image();
        im.src = src;
        galleryPreload.set(src, im);
      });
    });
  }

  function setGalleryIndex(idx) {
    const n = GALLERY.length;
    state.galleryIdx = ((idx % n) + n) % n;
    const item = GALLERY[state.galleryIdx];
    const targetSrc = getGallerySrc(item);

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

    if (img && stage && img.getAttribute('src') !== targetSrc) {
      const cached = galleryPreload.get(targetSrc);
      if (cached && cached.complete && cached.naturalWidth > 0) {
        img.src = targetSrc;
        img.alt = `SKAPLAR — ${item.name}`;
      } else {
        stage.classList.add('is-fading');
        const pre = new Image();
        pre.onload = () => {
          img.src = targetSrc;
          img.alt = `SKAPLAR — ${item.name}`;
          requestAnimationFrame(() => stage.classList.remove('is-fading'));
        };
        pre.onerror = () => {
          img.src = targetSrc;
          stage.classList.remove('is-fading');
        };
        pre.src = targetSrc;
      }
    }
  }

  function initGallery() {
    preloadGallery();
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

    // Touch swipe support on mobile
    const stage = $('#galleryStage');
    if (stage) {
      let startX = 0;
      stage.addEventListener('touchstart', (e) => {
        if (e.touches.length) startX = e.touches[0].clientX;
      }, { passive: true });
      stage.addEventListener('touchend', (e) => {
        if (!e.changedTouches.length) return;
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 40) {
          setGalleryIndex(state.galleryIdx + (dx < 0 ? 1 : -1));
        }
      }, { passive: true });
    }

    const toStudio = $('#galleryToStudio');
    if (toStudio) {
      toStudio.addEventListener('click', () => {
        const item = GALLERY[state.galleryIdx];
        state.studio = JSON.parse(JSON.stringify(item.studio));
        $$('#studioPresets .studio-preset').forEach((b) => b.classList.remove('is-active'));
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
     60FPS PIXEL-CACHED LIVE 3D STUDIO ENGINE (#studio)
     ------------------------------------------------------------------------ */
  const W = 570;
  const H = 428;
  const pixelCache = new Map(); // filename -> Promise<Uint8ClampedArray>

  const decodeCanvas = document.createElement('canvas');
  decodeCanvas.width = W;
  decodeCanvas.height = H;
  const decodeCtx = decodeCanvas.getContext('2d', { willReadFrequently: true });

  const workImgData = decodeCtx.createImageData(W, H);
  const outBuf = workImgData.data;

  function loadStudioPixels(filename, retry = 1) {
    if (pixelCache.has(filename)) return pixelCache.get(filename);
    const p = new Promise((resolve, reject) => {
      const attempt = (left) => {
        const img = new Image();
        img.onload = () => {
          decodeCtx.clearRect(0, 0, W, H);
          decodeCtx.drawImage(img, 0, 0, W, H);
          resolve(new Uint8ClampedArray(decodeCtx.getImageData(0, 0, W, H).data));
        };
        img.onerror = (err) => {
          if (left > 0) {
            setTimeout(() => attempt(left - 1), 220);
          } else {
            pixelCache.delete(filename);
            reject(err);
          }
        };
        const suffix = left < retry ? `?r=${Date.now()}` : '';
        img.src = `img/studio/${filename}${suffix}`;
      };
      attempt(retry);
    });
    pixelCache.set(filename, p);
    return p;
  }

  function warmStudioCache() {
    const coreFiles = [
      'cord_diff.png', 'cord_spec.png',
      'clasp_diff.png', 'clasp_spec.png', 'clasp_metal.png',
      'pod_s1_spec.png', 'pod_s2_spec.png', 'pod_s3_spec.png'
    ];
    const icons = ['heart', 'nfc', 'sport', 'battery', 'temp'];
    const all = [...coreFiles];
    for (let s = 1; s <= 3; s++) {
      for (const ic of icons) {
        all.push(`pod_s${s}_${ic}_diff.png`);
        all.push(`pod_s${s}_${ic}_metal.png`);
      }
    }
    let idx = 0;
    const step = () => {
      const batch = all.slice(idx, idx + 4);
      idx += 4;
      batch.forEach((f) => loadStudioPixels(f).catch(() => {}));
      if (idx < all.length) setTimeout(step, 180);
    };
    setTimeout(step, 400);
  }

  function hexToRgb01(hex) {
    const h = (hex || '#1b355e').replace('#', '');
    const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    return [
      parseInt(v.slice(0, 2), 16) / 255,
      parseInt(v.slice(2, 4), 16) / 255,
      parseInt(v.slice(4, 6), 16) / 255
    ];
  }

  // Ultra-fast single-buffer Porter-Duff source-over compositing (~1.5ms total!)
  function compositeLayerOntoBuffer(diffPx, specPx, hexColor, liftGain, specGain) {
    const [cr, cg, cb] = hexToRgb01(hexColor);
    const len = outBuf.length;

    for (let i = 0; i < len; i += 4) {
      const sa = diffPx[i + 3];
      if (sa === 0) continue;

      let sr = diffPx[i]     * liftGain;
      let sg = diffPx[i + 1] * liftGain;
      let sb = diffPx[i + 2] * liftGain;
      if (sr > 255) sr = 255;
      if (sg > 255) sg = 255;
      if (sb > 255) sb = 255;

      sr *= cr;
      sg *= cg;
      sb *= cb;

      if (specPx && specGain > 0) {
        sr += specPx[i]     * specGain;
        sg += specPx[i + 1] * specGain;
        sb += specPx[i + 2] * specGain;
        if (sr > 255) sr = 255;
        if (sg > 255) sg = 255;
        if (sb > 255) sb = 255;
      }

      if (sa === 255) {
        outBuf[i]     = sr;
        outBuf[i + 1] = sg;
        outBuf[i + 2] = sb;
        outBuf[i + 3] = 255;
      } else {
        const a = sa / 255;
        const inv = 1 - a;
        const da = outBuf[i + 3] / 255;
        const outA = a + da * inv;
        if (outA > 0) {
          outBuf[i]     = (sr * a + outBuf[i]     * da * inv) / outA;
          outBuf[i + 1] = (sg * a + outBuf[i + 1] * da * inv) / outA;
          outBuf[i + 2] = (sb * a + outBuf[i + 2] * da * inv) / outA;
          outBuf[i + 3] = outA * 255;
        }
      }
    }
  }

  let renderToken = 0;
  async function renderStudioCanvas() {
    const canvas = $('#studioCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const token = ++renderToken;

    const st = state.studio;
    const safeLoad = (f) => (f ? loadStudioPixels(f).catch(() => null) : Promise.resolve(null));

    const baseTasks = [
      safeLoad('cord_diff.png'),
      safeLoad('cord_spec.png'),
      safeLoad(st.clasp.finish === 'metal' ? 'clasp_metal.png' : 'clasp_diff.png'),
      st.clasp.finish === 'metal' ? Promise.resolve(null) : safeLoad('clasp_spec.png')
    ];

    const slotTasks = st.slots.map((slot, s) => {
      if (slot.icon === 'none') return Promise.resolve(null);
      const num = s + 1;
      const baseF = `pod_s${num}_${slot.icon}_${slot.finish === 'metal' ? 'metal' : 'diff'}.png`;
      const specF = slot.finish === 'metal' ? null : `pod_s${num}_spec.png`;
      return Promise.all([safeLoad(baseF), safeLoad(specF)]);
    });

    const [cordDiff, cordSpec, claspBase, claspSpec] = await Promise.all(baseTasks);
    const loadedSlots = await Promise.all(slotTasks);
    if (token !== renderToken) return;
    if (!cordDiff) return;

    outBuf.fill(0);

    // 1. Bare 360° braided elastic cord (NO rear magnetic barrel!)
    compositeLayerOntoBuffer(cordDiff, cordSpec, st.cord, 1.15, 0.28);

    // 2. Top SKAPLAR Core Clasp
    if (claspBase) {
      compositeLayerOntoBuffer(
        claspBase,
        claspSpec,
        st.clasp.color,
        st.clasp.finish === 'metal' ? 1.05 : 1.12,
        st.clasp.finish === 'metal' ? 0 : 0.44
      );
    }

    // 3. Slots 1, 2, 3
    for (let s = 0; s < 3; s++) {
      const pair = loadedSlots[s];
      if (!pair || !pair[0]) continue;
      const slot = st.slots[s];
      const isMetal = slot.finish === 'metal';
      compositeLayerOntoBuffer(
        pair[0],
        pair[1],
        slot.color,
        isMetal ? 1.06 : 1.10,
        isMetal ? 0 : 0.38
      );
    }

    ctx.putImageData(workImgData, 0, 0);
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

    // 1. Part tabs with live mounted icon names!
    const tabsWrap = $('#partTabs');
    if (tabsWrap) {
      const tabDefs = [
        { id: 'cord',  label: 'Gumička', dot: st.cord },
        { id: 'clasp', label: 'Jádro',   dot: st.clasp.color },
        { id: 'slot0', label: `1 · ${getIconDef(st.slots[0].icon).short}`, dot: st.slots[0].icon === 'none' ? 'transparent' : st.slots[0].color },
        { id: 'slot1', label: `2 · ${getIconDef(st.slots[1].icon).short}`, dot: st.slots[1].icon === 'none' ? 'transparent' : st.slots[1].color },
        { id: 'slot2', label: `3 · ${getIconDef(st.slots[2].icon).short}`, dot: st.slots[2].icon === 'none' ? 'transparent' : st.slots[2].color }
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

    // 2. Icon selector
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

    // 3. Finish selector
    const finishGroup = $('#finishGroup');
    const showFinish = (part.type === 'clasp') || (part.type === 'slot' && part.icon !== 'none');
    if (finishGroup) {
      finishGroup.style.display = showFinish ? 'block' : 'none';
      $$('#finishSeg .finish-btn').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.finish === part.finish);
      });
    }

    // 4. Curated SKAPLAR photo color finishes only (no custom color picker)
    const colorGroup = $('#colorGroup');
    const paletteRow = $('#paletteRow');
    const hexLabel = $('#activeColorHex');
    const hideColor = part.type === 'slot' && part.icon === 'none';

    if (colorGroup) colorGroup.style.display = hideColor ? 'none' : 'block';
    const list = part.finish === 'metal' ? SWATCHES_METAL : SWATCHES_MATTE;
    const activeSwatch = list.find((s) => s.hex.toLowerCase() === part.color.toLowerCase());
    if (hexLabel) hexLabel.textContent = activeSwatch ? activeSwatch.name : '';

    if (paletteRow && !hideColor) {
      paletteRow.innerHTML = list.map((sw) => `
        <button class="swatch-btn ${part.color.toLowerCase() === sw.hex.toLowerCase() ? 'is-active' : ''}"
                type="button"
                title="${sw.name}"
                aria-label="${sw.name}"
                data-swatch-hex="${sw.hex}"
                style="background:${sw.hex};"></button>
      `).join('');
    }

    // 5. Metrics & Waitlist sync (ZERO prices!)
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
    const prevCord = state.studio.cord.toLowerCase();
    const cordChoices = SWATCHES_MATTE.filter((s) => s.hex.toLowerCase() !== prevCord);
    const icons = ['heart', 'nfc', 'sport', 'battery', 'temp'];

    // Pick 3 distinct icons for crisp variety
    const pool = [...icons].sort(() => Math.random() - 0.5);
    const randSlot = (idx) => {
      const isMetal = Math.random() < 0.34;
      return {
        icon: pool[idx],
        finish: isMetal ? 'metal' : 'matte',
        color: pick(isMetal ? SWATCHES_METAL : SWATCHES_MATTE).hex
      };
    };

    const claspMetal = Math.random() < 0.25;
    state.studio = {
      cord: pick(cordChoices).hex,
      clasp: {
        finish: claspMetal ? 'metal' : 'matte',
        color: pick(claspMetal ? SWATCHES_METAL : SWATCHES_MATTE).hex
      },
      slots: [randSlot(0), randSlot(1), randSlot(2)]
    };
  }

  function initStudio() {
    syncStudioUI();
    renderStudioCanvas();
    warmStudioCache();

    const tabsWrap = $('#partTabs');
    if (tabsWrap) {
      tabsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-part]');
        if (!btn) return;
        state.activePart = btn.dataset.part;
        syncStudioUI();
      });
    }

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

    const paletteRow = $('#paletteRow');
    if (paletteRow) {
      paletteRow.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-swatch-hex]');
        if (!btn) return;
        applyPartColor(btn.dataset.swatchHex, true);
      });
    }

    const presetsWrap = $('#studioPresets');
    if (presetsWrap) {
      presetsWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-studio-preset]');
        if (!btn) return;
        const key = btn.dataset.studioPreset;
        $$('#studioPresets .studio-preset').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (key === 'random') {
          randomizeStudio();
          showToast('Namíchána náhodná kombinace');
        } else if (STUDIO_PRESETS[key]) {
          state.studio = JSON.parse(JSON.stringify(STUDIO_PRESETS[key]));
          showToast(`Načtena kombinace: ${btn.textContent.trim()}`);
        }
        syncStudioUI();
        renderStudioCanvas();
      });
    }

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
