/**
 * SKAPLAR — Modular Screen-Free Smart Wristband (skaplar.com)
 * Interactive Configurator, Anatomy Flip Schematic, Video Player & Waitlist
 */

(() => {
  'use strict';

  /* ==========================================================================
     DATA MODEL: MODULES, EDITIONS & PRESETS
     ========================================================================== */
  const BASE_PRICE = 2490;
  const BASE_WEIGHT = 9; // g (braided cord + main SKAPLAR capsule + magnetic clasp)
  const BASE_DAYS = 7;

  const MODULES = [
    {
      id: 'core',
      code: 'CORE',
      name: 'Hlavní kapsle SKAPLAR',
      short: 'Hlavní kapsle',
      fixed: true,
      price: 0,
      weight: 0,
      days: 0,
      finish: 'matte',
      underside: 'Nacvakávací drážka + magnetické nabíjecí piny',
      desc: 'Delší anatomicky zahnutá kapsle s vyraženým logem SKAPLAR. Ukrývá úsporné jádro systému, Bluetooth LE a základní baterii na 7 dní.'
    },
    {
      id: 'heart',
      code: 'PPG / HRV',
      name: 'Biometrie · Tep & HRV',
      short: 'Tep & HRV',
      fixed: false,
      price: 750,
      weight: 3,
      days: 0,
      finish: 'accent',
      underside: 'Čistá plocha + zapuštěný optický PPG senzor',
      desc: 'Kontinuální sledování srdečního tepu a variability (HRV) pomocí spodního zapuštěného optického senzoru bez vystupujících hran.'
    },
    {
      id: 'nfc',
      code: 'NFC',
      name: 'NFC bezkontaktní modul',
      short: 'NFC platby',
      fixed: false,
      price: 650,
      weight: 2,
      days: 0,
      finish: 'metal',
      underside: 'Čistá rovná nacvakávací drážka',
      desc: 'Bezkontaktní platby zápěstím, přístupové čipové karty, odemykání chytrých zámků a okamžité sdílení kontaktu.'
    },
    {
      id: 'sport',
      code: 'MOVE',
      name: 'Sport & krokoměr',
      short: 'Sport',
      fixed: false,
      price: 590,
      weight: 2,
      days: 0,
      finish: 'secondary',
      underside: 'Čistá rovná nacvakávací drážka',
      desc: 'Přesné měření kroků, tempa, spálené energie a automatické rozpoznání aktivity díky 6osému pohybovému senzoru.'
    },
    {
      id: 'temp',
      code: 'TEMP',
      name: 'Teploměr & regenerace',
      short: 'Teploměr',
      fixed: false,
      price: 590,
      weight: 2,
      days: 0,
      finish: 'warm',
      underside: 'Zapuštěný kontaktní NTC termistor',
      desc: 'Sleduje jemné odchylky kožní teploty přes noc pro včasné zachycení zátěže, únavy a regeneračního cyklu.'
    },
    {
      id: 'sleep',
      code: 'SLEEP',
      name: 'Spánek & klidový režim',
      short: 'Spánek',
      fixed: false,
      price: 550,
      weight: 2,
      days: 0,
      finish: 'dark',
      underside: 'Čistá rovná nacvakávací drážka',
      desc: 'Detailní analýza spánkových fází a klidového režimu bez jediné rozsvícené diody v noci.'
    },
    {
      id: 'battery',
      code: 'BAT+',
      name: 'Bateriový modul',
      short: 'Baterie +14d',
      fixed: false,
      price: 600,
      weight: 4,
      days: 14,
      finish: 'deep',
      underside: 'Nacvakávací drážka + napájecí mikrokontakty',
      desc: 'Rozšířená kapacita energie prodlouží provoz vašeho SKAPLARu ze 7 dnů až na 3 týdny bez nabíjení.'
    }
  ];

  const EDITIONS = [
    {
      id: 'navy',
      name: 'Deep Navy & Cobalt',
      short: 'Midnight Navy',
      badge: 'Hero edice',
      cordLabel: 'Midnight Navy šňůrka',
      photo: 'img/edition-navy.jpg',
      desc: 'Tmavě modrá pletená šňůrka s matně námořnickou hlavní kapslí, ledově modrým biometrickým modulem, saténově broušeným titanovým NFC a hlubokou modrou baterií.',
      swatches: ['#1c3252', '#bfd6ea', '#cfd6de', '#a66549'],
      colors: {
        cord: '#1e3557',
        cordWeave: '#385887',
        clasp: '#1c3252',
        claspHi: '#3d6194',
        claspText: '#0a1424',
        rearMetal: '#c8cfd8',
        rearMetalHi: '#eef2f7',
        pods: {
          accent: { bg: '#c1d8ec', hi: '#e3f0fb', icon: '#5b768f' },
          metal: { bg: '#cfd5dd', hi: '#f1f4f8', icon: '#626b77' },
          secondary: { bg: '#254c82', hi: '#4674b3', icon: '#0e2240' },
          warm: { bg: '#a86448', hi: '#cc8669', icon: '#522918' },
          dark: { bg: '#1b2c47', hi: '#344f7a', icon: '#0b1424' },
          deep: { bg: '#182d4d', hi: '#315080', icon: '#0a1526' }
        }
      }
    },
    {
      id: 'stealth',
      name: 'Stealth Black & Olive',
      short: 'Stealth & Olive',
      badge: 'Matná edice',
      cordLabel: 'Černo-olivová šňůrka',
      photo: 'img/edition-stealth-olive.jpg',
      desc: 'Černá a olivová pletená šňůrka v kombinaci s matně černými, antracitovými a olivově zelenými moduly pro maximálně nenápadný taktický vzhled.',
      swatches: ['#191c20', '#383d44', '#556347', '#6c737c'],
      colors: {
        cord: '#202620',
        cordWeave: '#4d5943',
        clasp: '#1b1e22',
        claspHi: '#393f47',
        claspText: '#090a0c',
        rearMetal: '#5d646d',
        rearMetalHi: '#8a929d',
        pods: {
          accent: { bg: '#2c3036', hi: '#4c525c', icon: '#101215' },
          metal: { bg: '#536146', hi: '#748564', icon: '#262e1f' },
          secondary: { bg: '#1e2126', hi: '#3a404a', icon: '#0a0b0d' },
          warm: { bg: '#454b52', hi: '#676f78', icon: '#1d2024' },
          dark: { bg: '#17191d', hi: '#323740', icon: '#07080a' },
          deep: { bg: '#4b5740', hi: '#6c7a5f', icon: '#21291b' }
        }
      }
    },
    {
      id: 'terracotta',
      name: 'Terracotta & Desert Clay',
      short: 'Terracotta Clay',
      badge: 'Zemitá edice',
      cordLabel: 'Terakotová šňůrka',
      photo: 'img/edition-terracotta.jpg',
      desc: 'Teplá terakotová pletená šňůrka doplněná o moduly v odstínech pálené hlíny, světlého pískovce a hluboké břidlicové šedi.',
      swatches: ['#b4583b', '#ded7c8', '#2b2f36', '#725c4f'],
      colors: {
        cord: '#9c4c33',
        cordWeave: '#c66f52',
        clasp: '#2a2d33',
        claspHi: '#4a4f59',
        claspText: '#111317',
        rearMetal: '#6e5c50',
        rearMetalHi: '#9b8677',
        pods: {
          accent: { bg: '#b85c3f', hi: '#db8063', icon: '#5c2818' },
          metal: { bg: '#2b2f36', hi: '#4c525e', icon: '#111317' },
          secondary: { bg: '#dfd8ca', hi: '#f5f1e8', icon: '#827a6b' },
          warm: { bg: '#b5593c', hi: '#d97c5e', icon: '#5c2818' },
          dark: { bg: '#3c3633', hi: '#615853', icon: '#1c1816' },
          deep: { bg: '#9b4a32', hi: '#c26b50', icon: '#4d2013' }
        }
      }
    },
    {
      id: 'white',
      name: 'Minimal White & Light Stone',
      short: 'Minimal White',
      badge: 'Čistý minimalismus',
      cordLabel: 'Krémově bílá šňůrka',
      photo: 'img/edition-white-stone.jpg',
      desc: 'Krémově bílá šňůrka s křídově bílými a světle kamennými moduly v harmonii se šampaňsky broušenou kovovou kapslí.',
      swatches: ['#f2f0ea', '#d6d2c8', '#c8bba6', '#9a958b'],
      colors: {
        cord: '#dcd8ce',
        cordWeave: '#f4f2ec',
        clasp: '#c8bba6',
        claspHi: '#e8dfd0',
        claspText: '#695f50',
        rearMetal: '#c5b9a6',
        rearMetalHi: '#ebe4d8',
        pods: {
          accent: { bg: '#f0efe9', hi: '#ffffff', icon: '#9c988f' },
          metal: { bg: '#d6d2c8', hi: '#eeece5', icon: '#7d7970' },
          secondary: { bg: '#e6e3db', hi: '#faf9f5', icon: '#8f8b82' },
          warm: { bg: '#cec4b3', hi: '#e8e0d2', icon: '#756d5f' },
          dark: { bg: '#c6c2b9', hi: '#e3e0d8', icon: '#6d6960' },
          deep: { bg: '#c8bba6', hi: '#e8dfd0', icon: '#6b6152' }
        }
      }
    },
    {
      id: 'burgundy',
      name: 'Burgundy & Dusty Rose',
      short: 'Burgundy',
      badge: 'Limitovaná 3D',
      cordLabel: 'Vínová šňůrka',
      photo: 'img/lineup-5-cgi.jpg',
      desc: 'Hluboká vínová pletená šňůrka se starorůžovými matnými moduly a šampaňským kovovým akcentem ze studiové kolekce.',
      swatches: ['#6b2231', '#b45c67', '#c8bba4', '#383d46'],
      colors: {
        cord: '#591b27',
        cordWeave: '#852e3f',
        clasp: '#702434',
        claspHi: '#9c3e52',
        claspText: '#330d15',
        rearMetal: '#484d56',
        rearMetalHi: '#747b87',
        pods: {
          accent: { bg: '#732636', hi: '#9e4053', icon: '#360e16' },
          metal: { bg: '#c9bca5', hi: '#eae1d1', icon: '#6e6454' },
          secondary: { bg: '#b05660', hi: '#d47c86', icon: '#572228' },
          warm: { bg: '#8a3544', hi: '#b55566', icon: '#40141c' },
          dark: { bg: '#4e1924', hi: '#782e3d', icon: '#24080e' },
          deep: { bg: '#c8baa2', hi: '#e8decb', icon: '#6c6252' }
        }
      }
    }
  ];

  const PRESETS = [
    { id: 'hero', label: 'Hero (3 moduly)', mods: ['heart', 'nfc', 'battery'] },
    { id: 'ultra', label: 'Ultralehká (2 moduly)', mods: ['heart', 'nfc'] },
    { id: 'sport', label: 'Sport & regenerace (4)', mods: ['heart', 'sport', 'temp', 'battery'] },
    { id: 'full', label: 'Plná sestava (6)', mods: ['heart', 'nfc', 'sport', 'temp', 'sleep', 'battery'] }
  ];

  /* ==========================================================================
     MINIMALIST DEBOSSED SVG ICONS (24x24 viewBox)
     ========================================================================== */
  function iconPath(id) {
    switch (id) {
      case 'core':
        return '<rect x="4" y="8" width="16" height="8" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="9.5" cy="12" r="1.2" fill="currentColor"/><path d="M13 12h3.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
      case 'heart':
        return '<path d="M12 20s-7-4.5-8.4-9C2.5 7.4 5 4.8 8 5.2c1.7.2 3 1.2 4 2.5 1-1.3 2.3-2.3 4-2.5 3-.4 5.5 2.2 4.4 5.8-1.4 4.5-8.4 9-8.4 9Z" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M6.8 12h2.7l1.3-2.6 2 5 1.3-2.4h3.1" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round"/>';
      case 'nfc':
        return '<path d="M8.2 9.4a4.2 4.2 0 0 1 0 5.2M11 7.2a7.4 7.4 0 0 1 0 9.6M13.8 5a10.6 10.6 0 0 1 0 14M5.8 11.1a1.8 1.8 0 0 1 0 1.8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>';
      case 'sport':
        return '<circle cx="14.5" cy="5.5" r="1.8" fill="currentColor"/><path d="M9.5 10.5l3-1.5 2.5 2.5 3-.5M12.5 9l-2 5.5 3.5 2.5-1 3.5M10.5 14.5l-3.5 2" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>';
      case 'temp':
        return '<path d="M14 14.3V6a2 2 0 1 0-4 0v8.3a3.5 3.5 0 1 0 4 0Z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="17.2" r="1.4" fill="currentColor"/><path d="M12 10.5v5.5M16.5 7h2M16.5 10h1.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>';
      case 'sleep':
        return '<path d="M18.6 14.8A7.6 7.6 0 0 1 9.2 5.4a7.8 7.8 0 1 0 9.4 9.4Z" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round"/>';
      case 'battery':
        return '<rect x="3.5" y="7.5" width="15" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M20.5 10.5v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><rect x="6.2" y="10" width="2.4" height="4" rx="0.6" fill="currentColor"/><rect x="9.8" y="10" width="2.4" height="4" rx="0.6" fill="currentColor"/><rect x="13.4" y="10" width="2.4" height="4" rx="0.6" fill="currentColor"/>';
      default:
        return '';
    }
  }

  /* ==========================================================================
     APPLICATION STATE
     ========================================================================== */
  const state = {
    editionId: 'navy',
    selectedMods: new Set(['heart', 'nfc', 'battery']),
    stageMode: 'builder',
    anatomySide: 'underside',
    wristSize: 'M (160–180 mm)'
  };

  function getEdition() {
    return EDITIONS.find(e => e.id === state.editionId) || EDITIONS[0];
  }

  function getActiveModules() {
    return MODULES.filter(m => !m.fixed && state.selectedMods.has(m.id));
  }

  function calcMetrics() {
    const active = getActiveModules();
    const price = BASE_PRICE + active.reduce((s, m) => s + m.price, 0);
    const weight = BASE_WEIGHT + active.reduce((s, m) => s + m.weight, 0);
    const days = BASE_DAYS + active.reduce((s, m) => s + m.days, 0);
    return { count: active.length, price, weight, days, active };
  }

  /* ==========================================================================
     SUBTLE TACTILE CLICK SOUND (Web Audio API, silent-safe)
     ========================================================================== */
  let audioCtx = null;
  function playSnapClick() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(620, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(190, audioCtx.currentTime + 0.028);
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.03);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.032);
    } catch (e) {}
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 2800);
  }

  /* ==========================================================================
     RENDER: INTERACTIVE LIVE BRACELET SVG
     ========================================================================== */
  function renderBraceletSvg() {
    const svg = document.getElementById('braceletSvg');
    if (!svg) return;

    const ed = getEdition();
    const c = ed.colors;
    const active = getActiveModules();

    // Upright oval cord geometry (mirrors Blender V4 proportions: Ry=31.5, Rz=36.5)
    const cx = 210;
    const cy = 212;
    const rx = 112;
    const ry = 138;

    // Position helper on ellipse (deg: 0 = right, 90 = bottom, 180 = left, -90 = top)
    function pt(deg) {
      const rad = (deg * Math.PI) / 180;
      const x = cx + rx * Math.cos(rad);
      const y = cy + ry * Math.sin(rad);
      // Tangent vector d/dtheta = (-rx sin, ry cos)
      const tx = -rx * Math.sin(rad);
      const ty = ry * Math.cos(rad);
      const angleDeg = (Math.atan2(ty, tx) * 180) / Math.PI;
      return { x, y, angleDeg };
    }

    // Build curved main SKAPLAR capsule along top-left arc (-124° to -86°)
    const topPos = pt(-112);

    // Build evenly distributed snapped pods along left-front arc (-150° down to +132° going counter-clockwise = 152° to 238° in standard coords? Wait: left is 180°, top is -90°/270°, bottom is 90°!)
    // Let's map carefully:
    // Top-left is 235° (x < cx, y < cy)
    // Pure left is 180° (x = cx - rx, y = cy)
    // Bottom-left is 125° (x < cx, y > cy)
    // Pure right (rear magnetic clasp) is 0° (x = cx + rx, y = cy)
    const capsuleDeg = 254; // top-left crown
    const capP = pt(capsuleDeg);

    // Module arc angles going DOWN the left side with clean visible braided cord gaps
    const n = active.length;
    const modAngles = [];
    if (n === 1) {
      modAngles.push(180);
    } else if (n === 2) {
      modAngles.push(196, 162);
    } else if (n === 3) {
      modAngles.push(206, 176, 146);
    } else if (n === 4) {
      modAngles.push(210, 182, 154, 126);
    } else if (n === 5) {
      modAngles.push(212, 187, 162, 137, 112);
    } else if (n >= 6) {
      modAngles.push(214, 191, 168, 145, 122, 99);
    }

    const rearP = pt(0);
    const podW = n >= 5 ? 43 : 48;
    const podH = n >= 5 ? 39 : 44;
    const podRx = n >= 5 ? 12.5 : 14;

    let podDefs = '';
    let podMarkup = '';

    active.forEach((mod, idx) => {
      const deg = modAngles[idx];
      const p = pt(deg);
      const pal = c.pods[mod.finish] || c.pods.accent;
      const gid = `podGrad_${mod.id}`;
      podDefs += `
        <linearGradient id="${gid}" x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stop-color="${pal.hi}"/>
          <stop offset="45%" stop-color="${pal.bg}"/>
          <stop offset="100%" stop-color="${pal.bg}"/>
        </linearGradient>
      `;

      // Tangent angle: rotate pod cleanly along the cord
      const rot = p.angleDeg - 90;
      const icoScale = n >= 5 ? 0.92 : 1;
      podMarkup += `
        <g transform="translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) rotate(${rot.toFixed(1)})" filter="url(#podShadow)">
          <!-- G2 Squircle Pod Shell -->
          <rect x="${(-podW / 2).toFixed(1)}" y="${(-podH / 2).toFixed(1)}" width="${podW}" height="${podH}" rx="${podRx}" fill="url(#${gid})" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
          <rect x="${(-podW / 2 + 3).toFixed(1)}" y="${(-podH / 2 + 3).toFixed(1)}" width="${podW - 6}" height="${podH - 6}" rx="${podRx - 2.5}" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="0.8"/>
          <!-- Debossed Icon (upright relative to viewer for readability) -->
          <g transform="rotate(${(-rot).toFixed(1)}) scale(${icoScale}) translate(-12, -12)" style="color:${pal.icon};opacity:0.92;">
            ${iconPath(mod.id)}
          </g>
        </g>
      `;
    });

    svg.innerHTML = `
      <defs>
        <filter id="podShadow" x="-35%" y="-35%" width="170%" height="170%">
          <feDropShadow dx="0" dy="10" stdDeviation="9" flood-color="#000000" flood-opacity="0.62"/>
        </filter>
        <filter id="cordShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000000" flood-opacity="0.55"/>
        </filter>
        <linearGradient id="claspGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c.claspHi}"/>
          <stop offset="55%" stop-color="${c.clasp}"/>
          <stop offset="100%" stop-color="${c.clasp}"/>
        </linearGradient>
        <linearGradient id="rearGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="${c.rearMetal}"/>
          <stop offset="45%" stop-color="${c.rearMetalHi}"/>
          <stop offset="100%" stop-color="${c.rearMetal}"/>
        </linearGradient>
        ${podDefs}
      </defs>

      <!-- Subtle Studio Floor Shadow -->
      <ellipse cx="${cx}" cy="382" rx="95" ry="11" fill="rgba(0,0,0,0.55)" filter="url(#cordShadow)"/>

      <!-- Single 24-Strand Micro-Braided Elastic Cord -->
      <g filter="url(#cordShadow)">
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${c.cord}" stroke-width="18"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${c.cordWeave}" stroke-width="14" stroke-dasharray="3.5 4.5" stroke-linecap="round" opacity="0.65"/>
        <ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="2" stroke-dasharray="2 6"/>
      </g>

      <!-- Flush Rear Brushed Titanium Magnetic Barrel Clasp -->
      <g transform="translate(${rearP.x.toFixed(1)}, ${rearP.y.toFixed(1)})" filter="url(#podShadow)">
        <rect x="-13" y="-31" width="26" height="62" rx="11" fill="url(#rearGrad)" stroke="rgba(255,255,255,0.3)" stroke-width="1"/>
        <!-- Hairline center magnetic parting seam -->
        <line x1="-13" y1="0" x2="13" y2="0" stroke="rgba(0,0,0,0.55)" stroke-width="1.3"/>
        <line x1="-12" y1="1.2" x2="12" y2="1.2" stroke="rgba(255,255,255,0.45)" stroke-width="0.7"/>
      </g>

      <!-- Curved Main SKAPLAR Capsule (Top-Left) -->
      <g transform="translate(${capP.x.toFixed(1)}, ${capP.y.toFixed(1)}) rotate(${(capP.angleDeg).toFixed(1)})" filter="url(#podShadow)">
        <rect x="-46" y="-17" width="92" height="34" rx="15" fill="url(#claspGrad)" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
        <text x="0" y="4" text-anchor="middle" fill="${c.claspText}" font-family="Space Grotesk, sans-serif" font-size="10.5" font-weight="700" letter-spacing="3.2" opacity="0.88">SKAPLAR</text>
      </g>

      <!-- Snapped Modular Pods -->
      ${podMarkup}
    `;
  }

  /* ==========================================================================
     RENDER: ANATOMY FLIP SCHEMATIC (UNDERSIDE SNAP-ON GROOVE + PPG vs OUTER)
     ========================================================================== */
  function renderAnatomy(side) {
    state.anatomySide = side;
    const wrap = document.getElementById('anatomySvgWrap');
    const note = document.getElementById('anatomyNote');
    const title = document.getElementById('anatomyTitle');
    const desc = document.getElementById('anatomyDesc');
    if (!wrap) return;

    document.querySelectorAll('[data-anatomy]').forEach(btn => {
      const active = btn.dataset.anatomy === side;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (side === 'underside') {
      wrap.innerHTML = `
        <svg viewBox="0 0 540 220" role="img" aria-label="Technický pohled na vnitřní stranu modulu: čistý povrch bez nápisů, nacvakávací drážka na šňůrku a zapuštěný optický PPG senzor">
          <defs>
            <linearGradient id="anaPod" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#223756"/>
              <stop offset="100%" stop-color="#111d30"/>
            </linearGradient>
          </defs>

          <!-- Braided cord running horizontally through the snap-on groove -->
          <rect x="30" y="96" width="480" height="28" rx="14" fill="#182a45" stroke="#365585" stroke-width="1.5"/>
          <line x1="40" y1="110" x2="500" y2="110" stroke="#4f74ab" stroke-width="14" stroke-dasharray="4 6" opacity="0.45"/>

          <!-- Module underside body (100% clean, zero text/icons) -->
          <rect x="180" y="42" width="180" height="136" rx="34" fill="url(#anaPod)" stroke="#4f709c" stroke-width="1.6"/>

          <!-- Precision Snap-On Groove channel gripping the cord -->
          <rect x="180" y="93" width="180" height="34" fill="#0b1320" stroke="#334c70" stroke-width="1.2"/>
          <line x1="184" y1="110" x2="356" y2="110" stroke="#355585" stroke-width="16" stroke-dasharray="3.5 5" opacity="0.55"/>

          <!-- Flush Optical PPG Sensor Window (offset cleanly above/within smooth skin-contact face) -->
          <rect x="234" y="54" width="72" height="26" rx="13" fill="#070a10" stroke="#3f5778" stroke-width="1.2"/>
          <circle cx="255" cy="67" r="5" fill="#16283d" stroke="#7fb3dc" stroke-width="1.2"/>
          <rect x="267" y="62" width="10" height="10" rx="2.5" fill="#1d3b32" stroke="#53c295" stroke-width="1.1"/>
          <circle cx="289" cy="67" r="4.2" fill="#16283d" stroke="#7fb3dc" stroke-width="1.2"/>

          <!-- Subtle recessed gold charging pins -->
          <circle cx="258" cy="148" r="3.5" fill="#c9ab6d" stroke="#5c4b28" stroke-width="1"/>
          <circle cx="282" cy="148" r="3.5" fill="#c9ab6d" stroke="#5c4b28" stroke-width="1"/>

          <!-- Minimalist Technical Callouts -->
          <line x1="270" y1="54" x2="270" y2="22" stroke="#8aa8cb" stroke-width="1" stroke-dasharray="2 2"/>
          <text x="270" y="15" text-anchor="middle" fill="#b8cee6" font-family="JetBrains Mono, monospace" font-size="10.5">ZAPUŠTĚNÝ OPTICKÝ PPG SENZOR</text>

          <line x1="360" y1="110" x2="430" y2="62" stroke="#8aa8cb" stroke-width="1" stroke-dasharray="2 2"/>
          <text x="435" y="58" fill="#b8cee6" font-family="JetBrains Mono, monospace" font-size="10">NACVAKÁVACÍ DRÁŽKA</text>
          <text x="435" y="72" fill="#7a8ba3" font-family="JetBrains Mono, monospace" font-size="9">(Ø 4,6 mm šňůrka)</text>

          <line x1="270" y1="154" x2="270" y2="196" stroke="#c9ab6d" stroke-width="1" stroke-dasharray="2 2"/>
          <text x="270" y="210" text-anchor="middle" fill="#d9c393" font-family="JetBrains Mono, monospace" font-size="10.5">NABÍJECÍ PINY · ČISTÁ STRANA BEZ NÁPISŮ</text>
        </svg>
      `;
      if (note) note.textContent = 'SPODNÍ POHLED · ČISTÝ POVRCH BEZ NÁPISŮ · NACVAKÁVACÍ DRÁŽKA + ZAPUŠTĚNÝ OPTICKÝ PPG SENZOR';
      if (title) title.textContent = 'Navržený pro 24/7 pohodlí na kůži';
      if (desc) desc.textContent = 'Vnitřní strana každého modulu je zcela čistá — bez certifikačních textů, bez log a bez vystouplých švů. Středem vede přesná nacvakávací drážka (snap-on groove), která modul pevně fixuje na pletenou šňůrku. Biometrické moduly mají hladce zapuštěný optický PPG senzor a miniaturní nabíjecí piny.';
    } else {
      wrap.innerHTML = `
        <svg viewBox="0 0 540 220" role="img" aria-label="Technický pohled na vnější pohledovou stranu modulu: G2 superelipsoid s hluboce raženou ikonou">
          <defs>
            <linearGradient id="anaOuter" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stop-color="#d7e8f6"/>
              <stop offset="55%" stop-color="#a8c7e2"/>
              <stop offset="100%" stop-color="#87abc9"/>
            </linearGradient>
          </defs>

          <!-- Braided cord -->
          <rect x="30" y="96" width="480" height="28" rx="14" fill="#182a45" stroke="#365585" stroke-width="1.5"/>
          <line x1="40" y1="110" x2="500" y2="110" stroke="#4f74ab" stroke-width="14" stroke-dasharray="4 6" opacity="0.45"/>

          <!-- Flat-crowned G2 Squircle Outer Face -->
          <rect x="190" y="34" width="160" height="152" rx="40" fill="url(#anaOuter)" stroke="#eef6fd" stroke-width="1.4"/>
          <rect x="200" y="44" width="140" height="132" rx="32" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>

          <!-- Debossed Heart + ECG icon -->
          <g transform="translate(234, 74) scale(3)" style="color:#4d6b85;">
            ${iconPath('heart')}
          </g>

          <!-- Dimensions -->
          <line x1="190" y1="18" x2="350" y2="18" stroke="#8aa8cb" stroke-width="1"/>
          <line x1="190" y1="13" x2="190" y2="23" stroke="#8aa8cb" stroke-width="1"/>
          <line x1="350" y1="13" x2="350" y2="23" stroke="#8aa8cb" stroke-width="1"/>
          <text x="270" y="13" text-anchor="middle" fill="#b8cee6" font-family="JetBrains Mono, monospace" font-size="10">13,2 mm (G2 SQUIRCLE)</text>

          <line x1="365" y1="34" x2="365" y2="186" stroke="#8aa8cb" stroke-width="1"/>
          <line x1="360" y1="34" x2="370" y2="34" stroke="#8aa8cb" stroke-width="1"/>
          <line x1="360" y1="186" x2="370" y2="186" stroke="#8aa8cb" stroke-width="1"/>
          <text x="378" y="60" fill="#b8cee6" font-family="JetBrains Mono, monospace" font-size="10.5">12,6 mm</text>
          <text x="378" y="74" fill="#7a8ba3" font-family="JetBrains Mono, monospace" font-size="9.5">výška 7,4 mm</text>

          <text x="270" y="210" text-anchor="middle" fill="#b8cee6" font-family="JetBrains Mono, monospace" font-size="10.5">SAMETOVÝ SOFT-TOUCH MAT · DEBOSSED RAŽBA BEZ POTISKU</text>
        </svg>
      `;
      if (note) note.textContent = 'VNĚJŠÍ POHLED · MATNÝ SOFT-TOUCH / BROUŠENÝ TITAN · ŽÁDNÝ DISPLEJ ANI SOLÁRNÍ PANEL';
      if (title) title.textContent = 'Čistý tvar bez jediné obrazovky';
      if (desc) desc.textContent = 'Plochá G2 geometrie sedí na zápěstí nízko a elegantně. Ikony jsou jemně vyraženy (debossed) přímo do eloxovaného kovu nebo sametového soft-touch materiálu — žádné levné potisky, žádné displeje, žádné solární články.';
    }
  }

  /* ==========================================================================
     RENDER: 7 MODULES CATALOG, CONFIGURATOR CONTROLS, EDITIONS & WAITLIST SYNC
     ========================================================================== */
  function renderModulesCatalog() {
    const grid = document.getElementById('modulesCatalog');
    if (!grid) return;

    grid.innerHTML = MODULES.map(m => {
      const isAdded = m.fixed || state.selectedMods.has(m.id);
      return `
        <article class="mod-card">
          <div class="mod-card__top">
            <div class="mod-pod-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">${iconPath(m.id)}</svg>
            </div>
            <span class="mod-card__code">${m.code}</span>
          </div>
          <h3>${m.name}</h3>
          <p>${m.desc}</p>
          <div style="font-family:var(--font-mono);font-size:0.69rem;color:var(--ink-3);">
            Vnitřní strana: ${m.underside}
          </div>
          <div class="mod-card__meta">
            <span>${m.fixed ? 'Součást základu' : `+${m.price} Kč · ${m.weight} g`}</span>
            ${m.fixed
              ? '<span style="color:var(--accent);font-weight:600;">Vždy v sestavě</span>'
              : `<button class="mod-add-btn ${isAdded ? 'is-added' : ''}" data-catalog-toggle="${m.id}" type="button">${isAdded ? 'V sestavě ✓' : '+ Přidat'}</button>`
            }
          </div>
        </article>
      `;
    }).join('');
  }

  function renderConfiguratorUI() {
    const ed = getEdition();
    const m = calcMetrics();

    // Presets
    const presetList = document.getElementById('presetList');
    if (presetList) {
      presetList.innerHTML = PRESETS.map(p => {
        const match = p.mods.length === state.selectedMods.size && p.mods.every(id => state.selectedMods.has(id));
        return `<button class="preset-btn ${match ? 'is-active' : ''}" data-preset="${p.id}" type="button">${p.label}</button>`;
      }).join('');
    }

    // Edition Swatches
    const swatchesWrap = document.getElementById('editionSwatches');
    if (swatchesWrap) {
      swatchesWrap.innerHTML = EDITIONS.map(e => `
        <button class="ed-pill ${e.id === state.editionId ? 'is-active' : ''}" data-pick-edition="${e.id}" type="button">
          <span class="ed-dot" style="background:linear-gradient(135deg, ${e.swatches[0]} 50%, ${e.swatches[1]} 50%);"></span>
          <div>
            <div class="ed-pill__name">${e.short}</div>
            <div class="ed-pill__sub">${e.badge}</div>
          </div>
        </button>
      `).join('');
    }

    // Module toggles (6 optional modules)
    const modToggles = document.getElementById('moduleToggles');
    if (modToggles) {
      modToggles.innerHTML = MODULES.filter(mod => !mod.fixed).map(mod => {
        const on = state.selectedMods.has(mod.id);
        return `
          <button class="mod-toggle ${on ? 'is-on' : ''}" data-toggle-mod="${mod.id}" type="button" aria-pressed="${on}">
            <span class="mod-toggle__l">
              <span class="mod-toggle__ico"><svg viewBox="0 0 24 24">${iconPath(mod.id)}</svg></span>
              <span>
                <span class="mod-toggle__name">${mod.short}</span>
                <span class="mod-toggle__price">+${mod.price} Kč · ${mod.weight} g</span>
              </span>
            </span>
            <span class="mod-toggle__check">${on ? '✓' : ''}</span>
          </button>
        `;
      }).join('');
    }

    // Stage photo & telemetry
    const photoEl = document.getElementById('stageEditionPhoto');
    if (photoEl) {
      photoEl.src = ed.photo;
      photoEl.alt = `SKAPLAR — edice ${ed.name}`;
    }

    document.getElementById('selectedEditionName').textContent = ed.name;
    document.getElementById('modulesCounterLabel').textContent = `Vybráno ${m.count} z 6 (+ hlavní kapsle)`;
    document.getElementById('teleCount').textContent = `${m.count} + jádro`;
    document.getElementById('teleWeight').textContent = `${m.weight} g`;
    document.getElementById('teleBattery').textContent = `${m.days} dní`;
    document.getElementById('configPrice').textContent = `${m.price.toLocaleString('cs-CZ')} Kč`;

    // Sync Waitlist summary box
    const wlEd = document.getElementById('wlEdition');
    const wlMods = document.getElementById('wlModules');
    if (wlEd) wlEd.textContent = `${ed.name} · orientačně ${m.price.toLocaleString('cs-CZ')} Kč`;
    if (wlMods) {
      const names = ['Hlavní kapsle SKAPLAR', ...m.active.map(x => x.short)];
      wlMods.textContent = names.join(' + ');
    }

    renderBraceletSvg();
    renderModulesCatalog();
  }

  function renderEditionsGrid() {
    const grid = document.getElementById('editionsGrid');
    if (!grid) return;

    // Showcase the 4 primary official editions
    const primaryFour = EDITIONS.slice(0, 4);
    grid.innerHTML = primaryFour.map(ed => `
      <article class="edition-card">
        <div class="edition-card__img">
          <img src="${ed.photo}" width="1024" height="576" alt="SKAPLAR edice ${ed.name}" loading="lazy">
          <span class="edition-badge">${ed.badge}</span>
        </div>
        <div class="edition-card__body">
          <div class="edition-card__head">
            <h3>${ed.name}</h3>
            <div class="swatch-row" aria-hidden="true">
              ${ed.swatches.map(hex => `<span style="background:${hex}"></span>`).join('')}
            </div>
          </div>
          <p>${ed.desc}</p>
          <div class="edition-card__foot">
            <span class="edition-card__cord">${ed.cordLabel}</span>
            <button class="btn btn--ghost btn--sm" data-choose-edition="${ed.id}" type="button">Poskládat v této edici &rarr;</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  /* ==========================================================================
     CINEMA VIDEO PLAYER
     ========================================================================== */
  function initVideoPlayer() {
    const card = document.getElementById('cinemaCard');
    const video = document.getElementById('revealVideo');
    const centerBtn = document.getElementById('cinemaCenterPlay');
    const playBtn = document.getElementById('videoPlayBtn');
    const muteBtn = document.getElementById('videoMuteBtn');
    if (!card || !video) return;

    const syncState = () => {
      const playing = !video.paused;
      card.classList.toggle('is-playing', playing);
      if (playBtn) playBtn.textContent = playing ? 'Pozastavit' : 'Přehrát';
      if (muteBtn) muteBtn.textContent = video.muted ? 'Zvuk: Vyp' : 'Zvuk: Zap';
    };

    const togglePlay = () => {
      if (video.paused) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
      syncState();
    };

    centerBtn?.addEventListener('click', () => {
      video.muted = false;
      video.play().catch(() => {
        video.muted = true;
        video.play().catch(() => {});
      });
      syncState();
    });
    playBtn?.addEventListener('click', togglePlay);
    video.addEventListener('click', togglePlay);
    muteBtn?.addEventListener('click', () => {
      video.muted = !video.muted;
      syncState();
    });
    video.addEventListener('play', syncState);
    video.addEventListener('pause', syncState);
    syncState();
  }

  /* ==========================================================================
     WAITLIST FORM (PERSISTENT IN LOCALSTORAGE)
     ========================================================================== */
  function initWaitlist() {
    const form = document.getElementById('waitlistForm');
    const done = document.getElementById('waitlistDone');
    const codeEl = document.getElementById('wlCode');
    const summaryEl = document.getElementById('wlDoneSummary');
    const resetBtn = document.getElementById('wlResetBtn');
    if (!form || !done) return;

    // Wrist size buttons
    document.querySelectorAll('#wristSizes .size-opt').forEach(btn => {
      btn.addEventListener('click', () => {
        playSnapClick();
        document.querySelectorAll('#wristSizes .size-opt').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.wristSize = btn.dataset.size;
      });
    });

    const showSaved = (data) => {
      form.style.display = 'none';
      done.classList.add('is-visible');
      if (codeEl) codeEl.textContent = `REZERVACE · ${data.code}`;
      if (summaryEl) {
        summaryEl.textContent = `E-mail ${data.email} je zapsán pro edici ${data.edition} (${data.size}) se sestavou: ${data.modules}.`;
      }
    };

    try {
      const existing = localStorage.getItem('skaplar-waitlist');
      if (existing) showSaved(JSON.parse(existing));
    } catch (e) {}

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('wlEmail');
      const email = (emailInput?.value || '').trim();
      if (!email || !email.includes('@') || !email.includes('.')) {
        emailInput?.focus();
        showToast('Zadejte prosím platnou e-mailovou adresu.');
        return;
      }

      const ed = getEdition();
      const m = calcMetrics();
      const code = `SKP-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
      const record = {
        code,
        email,
        edition: ed.name,
        size: state.wristSize,
        modules: ['Hlavní kapsle', ...m.active.map(x => x.short)].join(' + '),
        wish: (document.getElementById('wlWish')?.value || '').trim()
      };

      try { localStorage.setItem('skaplar-waitlist', JSON.stringify(record)); } catch (err) {}
      playSnapClick();
      showSaved(record);
      showToast('Místo na waitlistu je potvrzeno.');
    });

    resetBtn?.addEventListener('click', () => {
      try { localStorage.removeItem('skaplar-waitlist'); } catch (e) {}
      done.classList.remove('is-visible');
      form.style.display = 'flex';
    });
  }

  /* ==========================================================================
     GLOBAL INTERACTIONS & BOOT
     ========================================================================== */
  function toggleModule(id) {
    if (state.selectedMods.has(id)) {
      if (state.selectedMods.size <= 1) {
        showToast('Náramek potřebuje alespoň 1 modul kromě hlavní kapsle.');
        return;
      }
      state.selectedMods.delete(id);
    } else {
      state.selectedMods.add(id);
    }
    playSnapClick();
    renderConfiguratorUI();
  }

  function initInteractions() {
    // Theme toggle
    document.getElementById('themeToggle')?.addEventListener('click', () => {
      const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
      document.documentElement.dataset.theme = next;
      try { localStorage.setItem('skaplar-theme', next); } catch (e) {}
      playSnapClick();
    });

    // Mobile nav burger
    const burger = document.getElementById('navBurger');
    const navLinks = document.getElementById('navLinks');
    burger?.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
    navLinks?.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('is-open');
        burger?.setAttribute('aria-expanded', 'false');
      });
    });

    // Anatomy tabs
    document.querySelectorAll('[data-anatomy]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSnapClick();
        renderAnatomy(btn.dataset.anatomy);
      });
    });

    // Stage mode (interactive builder vs real photo)
    const stage = document.getElementById('configStage');
    document.querySelectorAll('[data-stage-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSnapClick();
        document.querySelectorAll('[data-stage-mode]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        state.stageMode = btn.dataset.stageMode;
        stage?.classList.toggle('show-photo', state.stageMode === 'photo');
      });
    });

    // Editions wide banner toggle (3D Studio vs Slate)
    const lineupImg = document.getElementById('lineupImg');
    document.querySelectorAll('[data-lineup]').forEach(btn => {
      btn.addEventListener('click', () => {
        playSnapClick();
        document.querySelectorAll('[data-lineup]').forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        if (lineupImg) {
          lineupImg.src = btn.dataset.lineup === 'slate' ? 'img/lineup-4-slate.jpg' : 'img/lineup-5-cgi.jpg';
        }
      });
    });

    // Delegated clicks for presets, editions, and module toggles
    document.addEventListener('click', (e) => {
      const presetBtn = e.target.closest('[data-preset]');
      if (presetBtn) {
        const p = PRESETS.find(x => x.id === presetBtn.dataset.preset);
        if (p) {
          state.selectedMods = new Set(p.mods);
          playSnapClick();
          renderConfiguratorUI();
        }
        return;
      }

      const pickEd = e.target.closest('[data-pick-edition]');
      if (pickEd) {
        state.editionId = pickEd.dataset.pickEdition;
        playSnapClick();
        renderConfiguratorUI();
        return;
      }

      const chooseEd = e.target.closest('[data-choose-edition]');
      if (chooseEd) {
        state.editionId = chooseEd.dataset.chooseEdition;
        playSnapClick();
        renderConfiguratorUI();
        document.getElementById('konfigurator')?.scrollIntoView({ behavior: 'smooth' });
        showToast(`Vybrána edice ${getEdition().name}`);
        return;
      }

      const toggleBtn = e.target.closest('[data-toggle-mod]');
      if (toggleBtn) {
        toggleModule(toggleBtn.dataset.toggleMod);
        return;
      }

      const catBtn = e.target.closest('[data-catalog-toggle]');
      if (catBtn) {
        const id = catBtn.dataset.catalogToggle;
        const wasOn = state.selectedMods.has(id);
        toggleModule(id);
        const mod = MODULES.find(x => x.id === id);
        if (mod) showToast(wasOn ? `Odebráno ze sestavy: ${mod.short}` : `Přidáno do sestavy: ${mod.short}`);
      }
    });

    // Scroll reveal IntersectionObserver
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAnatomy('underside');
    renderEditionsGrid();
    renderConfiguratorUI();
    initVideoPlayer();
    initWaitlist();
    initInteractions();
  });
})();
