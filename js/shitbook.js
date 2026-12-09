/**
 * SHITBOOK × MICHAL MAZGAL — HYPERGAMIE MACBOOKŮ (SKAPLAR.COM)
 * Interactive Engine:
 * - Apple Bento Simulators (8GB Teplárna Stress Test & 105° Cafe Protractor)
 * - Pixel-Perfect Bezier Hypergamy Diagram with Interactive Hover Inspector
 * - TikTok FYP 2026 & Michal Mazgal Soundboard
 * - E-Shop Configurator, Cart (+/- qty, Promo Codes) & Confetti Canvas
 * - Michal Mazgal ("One More Thing...") Modal & Protocol
 */

(() => {
  'use strict';

  /* ==========================================================================
     AUDIO FX (Web Audio API Synthesizer)
     ========================================================================== */
  class SoundFX {
    constructor() {
      try {
        this.enabled = localStorage.getItem('shitbook_sound') !== 'false';
      } catch (e) {
        this.enabled = true;
      }
      this.ctx = null;
    }

    initCtx() {
      if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        this.ctx = new AudioCtx();
      }
    }

    playClick() {
      if (!this.enabled) return;
      try {
        this.initCtx();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(840, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(420, this.ctx.currentTime + 0.035);
        gain.gain.setValueAtTime(0.06, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.035);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.04);
      } catch (e) {}
    }

    playSuccess() {
      if (!this.enabled) return;
      try {
        this.initCtx();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const now = this.ctx.currentTime;
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.075);
          gain.gain.setValueAtTime(0.08, now + i * 0.075);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.075 + 0.25);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + i * 0.075);
          osc.stop(now + i * 0.075 + 0.25);
        });
      } catch (e) {}
    }

    playMazgalFanfare() {
      if (!this.enabled) return;
      try {
        this.initCtx();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const now = this.ctx.currentTime;
        [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          const osc = this.ctx.createOscillator();
          const gain = this.ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(freq, now + i * 0.085);
          gain.gain.setValueAtTime(0.05, now + i * 0.085);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + 0.42);
          osc.connect(gain);
          gain.connect(this.ctx.destination);
          osc.start(now + i * 0.085);
          osc.stop(now + i * 0.085 + 0.44);
        });
      } catch (e) {}
    }

    playAuraLoss() {
      if (!this.enabled) return;
      try {
        this.initCtx();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(440, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(110, this.ctx.currentTime + 0.6);
        gain.gain.setValueAtTime(0.11, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.6);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.6);
      } catch (e) {}
    }

    playPhonkBass() {
      if (!this.enabled) return;
      try {
        this.initCtx();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(135, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(42, this.ctx.currentTime + 0.45);
        gain.gain.setValueAtTime(0.26, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.5);
      } catch (e) {}
    }

    playJetEngine() {
      if (!this.enabled) return;
      try {
        this.initCtx();
        if (this.ctx.state === 'suspended') this.ctx.resume();
        const bufferSize = this.ctx.sampleRate * 0.8;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;
        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;
        const filter = this.ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(1100, this.ctx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(3400, this.ctx.currentTime + 0.7);
        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(0.11, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.001, this.ctx.currentTime + 0.8);
        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.ctx.destination);
        noise.start();
      } catch (e) {}
    }

    toggle() {
      this.enabled = !this.enabled;
      try {
        localStorage.setItem('shitbook_sound', this.enabled ? 'true' : 'false');
      } catch (e) {}
      return this.enabled;
    }
  }

  const sfx = new SoundFX();

  /* ==========================================================================
     CONFETTI ENGINE
     ========================================================================== */
  function launchConfetti(goldOnly = false) {
    const canvas = document.getElementById('confettiCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const palette = goldOnly
      ? ['#ffd60a', '#ff9f0a', '#ffffff', '#fbbf24']
      : ['#2997ff', '#bf5af2', '#ff375f', '#30d158', '#ffd60a'];

    const pieces = Array.from({ length: 110 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height * 0.4,
      w: 6 + Math.random() * 6,
      h: 4 + Math.random() * 5,
      vx: (Math.random() - 0.5) * 4.5,
      vy: 3 + Math.random() * 5,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      color: palette[Math.floor(Math.random() * palette.length)]
    }));

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.rot += p.vRot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      frame++;
      if (frame < 160) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
    requestAnimationFrame(tick);
  }

  /* ==========================================================================
     CATALOG DATA (APPLE STUDIO RENDERS + MICHAL MAZGAL EDITION)
     ========================================================================== */
  const PRODUCTS = [
    {
      id: 'mazgal-samotbook-pro',
      name: 'MazgalBook Pro 16″ Šamot Edition',
      badge: 'GOD TIER · LIBEREC',
      badgeClass: 'badge-gold',
      category: 'mazgal',
      basePrice: 39990,
      baseSmv: 11.0,
      subtitle: '40 kg šamotové drti · Keramzit · Cihly z bouračky · Trombeho stěna',
      desc: 'Vlajková loď podle originálního konceptu Michala Mazgala z Liberce. Odpadní teplo z GPU se v létě ukládá do šamotu a v zimě vytápí celý byt zadarmo.',
      specs: ['40 kg Šamotová drť', 'Trombeho stěna ready', 'Výpočetní engine AI', 'Aura: +999 999 999'],
      image: 'img/shitbook_samot.jpg',
      color: 'spaceblack'
    },
    {
      id: 'sb-pro-16-max',
      name: 'ShitBook Pro 16″ Hypergamy Max',
      badge: 'GIGACHAD STATUS',
      badgeClass: 'badge-gold',
      category: 'pro',
      basePrice: 189990,
      baseSmv: 9.9,
      subtitle: 'Čip M4 Max · 128 GB Unified Memory · 8 TB SSD · Space Black',
      desc: 'Pohlcovač pohledů v kavárně. Space Black lak pohlcuje 99,8 % světla a 100 % pochybností o tvém kontu. V EMA Espresso Baru získáš stůl s předstihem.',
      specs: ['M4 Max 16-core CPU', 'Zero Swap Memory', '120Hz ProMotion flex', 'Aura Karlín: +1 000 000'],
      image: 'img/shitbook_pro_spaceblack.jpg',
      color: 'spaceblack'
    },
    {
      id: 'mazgal-cihla-akumulator',
      name: 'Šamotový Akumulátor & Cihla z Bouračky™',
      badge: 'MAZGAL BYPASS',
      badgeClass: 'badge-gold',
      category: 'mazgal',
      basePrice: 1490,
      baseSmv: 10.5,
      subtitle: 'Pasivní podložka pod přehřátý MacBook · Akumulace tepla až do dubna',
      desc: 'Přilož pod svůj horký M1 Air nebo Intel Core i9. Cihla z liberecké bouračky nasaje 104 °C swapového tepla a promění notebook v samonabíjecí teplárnu.',
      specs: ['Pálená cihla Grade A', 'Pytlík keramzitu zdarma', 'Nulové ztráty tepla', 'Certifikováno na Médium.cz'],
      image: 'img/mazgal.jpg',
      color: 'spaceblack'
    },
    {
      id: 'sb-pro-14-redpill',
      name: 'ShitBook Pro 14″ Redpill Special',
      badge: 'OPTIMÁLNÍ KOMPROMIS',
      badgeClass: 'badge-blue',
      category: 'pro',
      basePrice: 64990,
      baseSmv: 7.8,
      subtitle: 'Čip M3 Pro · 18 GB RAM · 1 TB SSD · Space Black',
      desc: '18 GB RAM je mistrovské dílo Tima Cooka — ani málo, ani dost, přesně tolik, aby ses necítil jako incel, ale v noci přemýšlel, proč jsi nevzal Maxe.',
      specs: ['M3 Pro 11-core CPU', '18 GB RAM hranice', 'Nativní HDMI port', 'Barista tě pozdraví'],
      image: 'img/shitbook_pro_spaceblack.jpg',
      color: 'spaceblack'
    },
    {
      id: 'sb-air-13-incel',
      name: 'ShitBook Air 13″ Incel Copium',
      badge: 'TEPLÁRNA 104 °C',
      badgeClass: 'badge-hot',
      category: 'air',
      basePrice: 24990,
      baseSmv: 2.1,
      subtitle: 'Čip M1 · 8 GB RAM · 256 GB Throttled SSD · Rose Gold',
      desc: 'Legendární konfigurace, na které otevřeš tři taby a systém vyhoří do swapu. Bez Mazgalovy šamotové podložky hrozí sociální karanténa v okruhu 30 metrů.',
      specs: ['Pasivní smažení 104 °C', '8GB = 16GB copium', 'Vhodné pro teplárnu', 'Aura: -500 000'],
      image: 'img/shitbook_air_incel.jpg',
      color: 'rosegold'
    },
    {
      id: 'sb-air-15-normie',
      name: 'ShitBook Air 15″ Coffee Normie',
      badge: 'MID-TIER SLEEK',
      badgeClass: 'badge-blue',
      category: 'air',
      basePrice: 42990,
      baseSmv: 6.2,
      subtitle: 'Čip M3 · 16 GB RAM · 512 GB SSD · Midnight',
      desc: 'Vypadá jako Pro, stojí méně než Pro, ale chybí mu větrák a porty. Udělá dojem na studenty gymnázia, markeťačky však prohlédnou tvůj bluf.',
      specs: ['15.3″ Liquid Retina', '16 GB RAM (Normie)', 'Otisky do 3 sekund', 'Aura: Neutrální'],
      image: 'img/karlin_cafe_lifestyle.jpg',
      color: 'starlight'
    },
    {
      id: 'sb-touchbar-chernobyl',
      name: 'ShitBook Chernobyl Vintage 15″',
      badge: 'ZÁKLAD PRO TEPLÁRNU',
      badgeClass: 'badge-warn',
      category: 'vintage',
      basePrice: 14990,
      baseSmv: 0.9,
      subtitle: 'Intel Core i9 · Touch Bar · Schváleno Michalem Mazgalem pro vytápění',
      desc: 'Dva větráky řvou na 7 200 RPM už při otevření kalkulačky. V Praze ostuda, ale v Liberci na cihlách spolehlivě vytopí chatu 3+1.',
      specs: ['Intel Core i9 (98 °C)', 'Hluk 84 dB Boeing', 'Výhřevnost 450 W', 'Doporučeno pro šamot'],
      image: 'img/shitbook_chernobyl.jpg',
      color: 'silver'
    },
    {
      id: 'acc-shitcloth-ultra',
      name: 'ShitCloth™ iHadřík Ultra Max',
      badge: '99 % MARŽE',
      badgeClass: 'badge-gold',
      category: 'acc',
      basePrice: 890,
      baseSmv: 8.5,
      subtitle: 'Neabrazivní mikrovlákno · Vyražené logo Skaplar · Bílá',
      desc: 'Statusový hadřík pro leštění loga. Umožňuje sedět v kavárně tři hodiny, nepustit notebook a jen metodicky leštit víko s pohledem génia.',
      specs: ['Pro všechny displeje', 'Zvýší cenu ega o 15 %', 'Praní zakázáno', 'Nadřazenost: 100 %'],
      image: 'img/shitcloth_luxury.jpg',
      color: 'silver'
    },
    {
      id: 'acc-dongle-octopus',
      name: 'Dongle Octopus™ 18v1 Chobotnice',
      badge: 'KYBER-BYPASS',
      badgeClass: 'badge-warn',
      category: 'acc',
      basePrice: 2490,
      baseSmv: 3.0,
      subtitle: 'USB-C na VGA, SCART, RS-232, disketovou mechaniku a jack',
      desc: 'Visí z boku ShitBooku jako umělá plíce. Nezbytný doplněk pro každého, kdo si koupil tenký notebook a teď k němu nosí brašnu kabelů.',
      specs: ['18 portů v řadě', 'Váha 420 g kabelů', 'Topí víc než Air', 'Aura: -2 000 000'],
      image: 'img/shitbook_dongle_octopus.jpg',
      color: 'spaceblack'
    },
    {
      id: 'acc-sticker-copium',
      name: 'Nálepka "8GB IS ENOUGH" Copium',
      badge: 'PSYCHOLOGICKÝ ŠTÍT',
      badgeClass: 'badge-hot',
      category: 'acc',
      basePrice: 290,
      baseSmv: 1.5,
      subtitle: 'Matná vinylová samolepka · Odolná vůči slzám z Activity Monitoru',
      desc: 'Nalep na víko svého M1 Air a ukaž světu, že se odmítáš smířit s realitou swapování.',
      specs: ['100 % vodotěsná', 'Zakryje škrábanec', 'Uklidňuje před spaním', 'Doporučeno Applem'],
      image: 'img/shitbook_copium_sticker.jpg',
      color: 'rosegold'
    }
  ];

  const MAZGAL_RELIC = {
    id: 'secret-mazgal-relic',
    name: 'Požehnání Michala Mazgala (Apex Edition)',
    badge: 'CLASSIFIED ∞ SMV',
    badgeClass: 'badge-gold',
    category: 'mazgal',
    basePrice: 0,
    baseSmv: 11.0,
    subtitle: 'Tajný kernel · Pasivní chlazení bez trička · Integer Overflow Aura',
    desc: 'Nejvyšší relikvie v dějinách Liberce i Karlína. Majitelé M4 Max dobrovolně vstávají od zásuvky.',
    specs: ['RAM: Nepotřebuje', 'Aura: +999 999 999', 'SMV: 11.0 / 10', 'Cena: K nezaplacení'],
    image: 'img/mazgal.jpg',
    color: 'spaceblack'
  };

  /* ==========================================================================
     SHOPPING CART MANAGER
     ========================================================================== */
  class CartManager {
    constructor() {
      this.items = this.load();
      this.promoDiscount = 0;
      this.promoSurcharge = 0;
      this.promoPenalty = 0;
      this.appliedCode = null;
    }

    load() {
      try {
        const stored = localStorage.getItem('shitbook_cart');
        return stored ? JSON.parse(stored) : [];
      } catch (e) {
        return [];
      }
    }

    save() {
      try {
        localStorage.setItem('shitbook_cart', JSON.stringify(this.items));
      } catch (e) {}
    }

    addItem(product, config = {}) {
      const configKey = `${product.id}_${config.ram || 'def'}_${config.ssd || 'def'}_${config.color || 'def'}_${config.cloth ? 'c' : 'n'}_${config.barista ? 'b' : 'n'}`;
      const existing = this.items.find(i => i.key === configKey);

      let price = product.basePrice;
      let smv = product.baseSmv;

      if (config.ramPrice) price += config.ramPrice;
      if (config.ssdPrice) price += config.ssdPrice;
      if (config.cloth) price += 890;
      if (config.barista) price += 499;
      if (config.ramSmv) smv += config.ramSmv;

      if (existing) {
        existing.qty += 1;
      } else {
        this.items.push({
          key: configKey,
          id: product.id,
          name: product.name,
          price,
          smv: Math.min(11, Math.max(0.5, smv)),
          qty: 1,
          config,
          image: product.image
        });
      }

      this.save();
      this.render();
      sfx.playSuccess();
      showToast(`🛒 Přidáno do košíku: ${product.name}`);
    }

    updateQty(key, delta) {
      const item = this.items.find(i => i.key === key);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) this.items = this.items.filter(i => i.key !== key);
      this.save();
      this.render();
      sfx.playClick();
    }

    removeItem(key) {
      this.items = this.items.filter(i => i.key !== key);
      this.save();
      this.render();
      sfx.playClick();
    }

    clear() {
      this.items = [];
      this.promoDiscount = 0;
      this.promoSurcharge = 0;
      this.promoPenalty = 0;
      this.appliedCode = null;
      this.save();
      this.render();
    }

    applyPromo(code) {
      const clean = (code || '').trim().toUpperCase();
      this.promoDiscount = 0;
      this.promoSurcharge = 0;
      this.promoPenalty = 0;
      this.appliedCode = null;

      if (clean === 'MAZGAL' || clean === 'MICHAL') {
        openMazgalSecret('promo');
        this.promoDiscount = 0.5;
        this.appliedCode = 'MAZGAL (-50 % Liberec Apex Sleva)';
        this.render();
        return;
      }

      if (clean === 'SAMOT' || clean === 'TEPLARNA') {
        this.promoDiscount = 0.25;
        this.appliedCode = 'SAMOT (-25 % Dotace na cihly z bouračky)';
        showToast('🧱 Kód SAMOT uplatněn: 25 % sleva na stavbu teplárny!');
      } else if (clean === 'COPIUM') {
        this.promoDiscount = 0.15;
        this.appliedCode = 'COPIUM (-15 % za psychickou újmu)';
        showToast('✅ Promo kód COPIUM: 15 % sleva na odškodnění!');
      } else if (clean === 'KARLIN') {
        this.promoSurcharge = 0.2;
        this.appliedCode = 'KARLIN (+20 % hipster přirážka)';
        showToast('☕ Kód KARLIN: Připočteno 20 % za výběrovou kávu!');
      } else if (clean === '8GB') {
        this.promoPenalty = 5000;
        this.appliedCode = '8GB (+5 000 Kč pokuta za dezinformace)';
        showToast('⚠️ Pokuta 5 000 Kč za obhajobu 8 GB RAM v roce 2026!');
      } else if (clean === 'TIMCOOK') {
        this.promoDiscount = 0.01;
        this.appliedCode = 'TIMCOOK (-1 % z milosti)';
        showToast('🍏 Tim Cook ti poděkoval za nákup s 1% slevou.');
      } else {
        showToast('❌ Neznámý kód. Zkus MAZGAL, SAMOT, COPIUM, KARLIN nebo 8GB.');
      }

      this.render();
    }

    calculateTotal() {
      const subtotal = this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
      const discountAmount = subtotal * this.promoDiscount;
      const surchargeAmount = subtotal * this.promoSurcharge;
      const total = subtotal - discountAmount + surchargeAmount + this.promoPenalty;
      return {
        subtotal,
        discountAmount,
        surchargeAmount,
        penalty: this.promoPenalty,
        total: Math.max(0, Math.round(total))
      };
    }

    render() {
      const badge = document.getElementById('cartBadge');
      const count = this.items.reduce((sum, i) => sum + i.qty, 0);
      if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
      }

      const avgEl = document.getElementById('cartAvgSmv');
      if (avgEl) {
        if (this.items.length > 0) {
          const maxSmv = Math.max(...this.items.map(i => i.smv));
          avgEl.textContent = `Peak SMV košíku: ${maxSmv.toFixed(1)} / 10`;
        } else {
          avgEl.textContent = '';
        }
      }

      const list = document.getElementById('cartItemsList');
      const emptyState = document.getElementById('cartEmptyState');
      const footer = document.getElementById('cartDrawerFooter');
      if (!list) return;

      if (this.items.length === 0) {
        list.innerHTML = '';
        if (emptyState) emptyState.style.display = 'block';
        if (footer) footer.style.display = 'none';
        return;
      }

      if (emptyState) emptyState.style.display = 'none';
      if (footer) footer.style.display = 'block';

      list.innerHTML = this.items.map(item => {
        const configDesc = [];
        if (item.config.ramLabel) configDesc.push(item.config.ramLabel);
        if (item.config.ssdLabel) configDesc.push(item.config.ssdLabel);
        if (item.config.colorLabel) configDesc.push(item.config.colorLabel);
        if (item.config.cloth) configDesc.push('+ iHadřík');
        if (item.config.barista) configDesc.push('+ Barista VIP');

        return `
          <div class="cart-item-row" data-key="${item.key}">
            <div class="cart-item-thumb">
              <img src="${item.image}" alt="${item.name}" style="width:100%;height:100%;object-fit:cover;">
            </div>
            <div class="cart-item-details">
              <div class="cart-item-name">${item.name}</div>
              <div class="cart-item-desc">${configDesc.join(' · ') || 'Základní konfigurace'}</div>
              <div class="cart-item-price">${(item.price * item.qty).toLocaleString('cs-CZ')} Kč <span style="font-size:0.7rem;color:var(--text-dim);">(SMV ${item.smv.toFixed(1)})</span></div>
              <div class="cart-qty-controls">
                <button class="qty-btn" data-qty-minus="${item.key}" type="button" aria-label="Ubrat kus">−</button>
                <span style="font-size:0.78rem;font-weight:700;min-width:18px;text-align:center;">${item.qty}</span>
                <button class="qty-btn" data-qty-plus="${item.key}" type="button" aria-label="Přidat kus">+</button>
              </div>
            </div>
            <button class="cart-item-remove" data-remove-key="${item.key}" type="button" aria-label="Odstranit položku">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
            </button>
          </div>
        `;
      }).join('');

      const totals = this.calculateTotal();
      const subtotalEl = document.getElementById('cartSubtotal');
      const discountEl = document.getElementById('cartDiscountRow');
      const grandTotalEl = document.getElementById('cartGrandTotal');

      if (subtotalEl) subtotalEl.textContent = `${totals.subtotal.toLocaleString('cs-CZ')} Kč`;
      if (grandTotalEl) grandTotalEl.textContent = `${totals.total.toLocaleString('cs-CZ')} Kč`;

      if (discountEl) {
        if (this.appliedCode) {
          discountEl.style.display = 'flex';
          const diff = Math.round(totals.surchargeAmount - totals.discountAmount + totals.penalty);
          discountEl.innerHTML = `<span>${this.appliedCode}:</span> <strong>${diff >= 0 ? '+' : ''}${diff.toLocaleString('cs-CZ')} Kč</strong>`;
        } else {
          discountEl.style.display = 'none';
        }
      }
    }
  }

  const cart = new CartManager();

  /* ==========================================================================
     PRODUCT CATALOG RENDER
     ========================================================================== */
  function renderProducts(filter = 'all') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    const filtered = filter === 'all' ? PRODUCTS : PRODUCTS.filter(p => p.category === filter);

    grid.innerHTML = filtered.map(prod => {
      const monthly = Math.max(19, Math.round(prod.basePrice / 48)).toLocaleString('cs-CZ');
      return `
        <article class="product-card" data-category="${prod.category}">
          <div class="product-badge-wrap">
            <span class="product-badge ${prod.badgeClass}">${prod.badge}</span>
            <span class="smv-indicator">SMV: <span>${prod.baseSmv.toFixed(1)}/10</span></span>
          </div>

          <div class="product-visual-wrap">
            <img src="${prod.image}" alt="${prod.name}" class="product-img-render" loading="lazy">
          </div>

          <div class="product-info">
            <h3 class="product-title">${prod.name}</h3>
            <p class="product-subtitle">${prod.subtitle}</p>
            <p class="product-desc">${prod.desc}</p>

            <ul class="product-specs-list">
              ${prod.specs.map(s => `<li><span class="spec-icon">✓</span> ${s}</li>`).join('')}
            </ul>

            <div class="product-footer">
              <div>
                <div class="price-label">Cena flexu</div>
                <div class="price-amount">${prod.basePrice.toLocaleString('cs-CZ')} Kč</div>
                <div class="price-monthly">nebo ${monthly} Kč/měs.</div>
              </div>
              <div class="product-btns">
                <button class="btn-config" data-open-config="${prod.id}" type="button">
                  ${prod.category === 'acc' ? 'Koupit' : 'Konfigurovat'}
                </button>
                <button class="btn-quick-add" data-quick-add="${prod.id}" type="button" title="Rychle do košíku">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ==========================================================================
     APPLE BENTO SIMULATORS (SWAP TEPLÁRNA STRESS TEST & 105° PROTRACTOR)
     ========================================================================== */
  function initBentoSimulators() {
    let ramLoad = 2.2;
    const appsMap = { chrome: 3.0, figma: 4.5, slack: 2.8, docker: 6.0 };

    function updateMeters() {
      const airUsed = Math.min(8.0, ramLoad);
      const airSwap = Math.max(0, ramLoad - 6.4);
      const airPct = Math.min(100, (ramLoad / 8.0) * 100);
      const airTemp = Math.min(109, Math.round(40 + ramLoad * 4.1));

      const barAir = document.getElementById('simAirBar');
      const ramAir = document.getElementById('simAirRam');
      const swapAir = document.getElementById('simAirSwap');
      const tempAir = document.getElementById('simAirTemp');
      const statAir = document.getElementById('simAirStatus');
      const auraAir = document.getElementById('simAirAura');

      if (barAir) {
        barAir.style.width = `${airPct}%`;
        barAir.style.background = airSwap > 4 ? '#ff375f' : airSwap > 0 ? '#ff9f0a' : '#30d158';
      }
      if (ramAir) ramAir.textContent = `${airUsed.toFixed(1)} / 8.0 GB`;
      if (swapAir) swapAir.textContent = `${airSwap.toFixed(1)} GB`;
      if (tempAir) tempAir.textContent = `${airTemp} °C`;

      if (statAir && auraAir) {
        if (airSwap > 6) {
          statAir.textContent = 'TEPLÁRNA (MAZGAL APPROVED 🔥)';
          statAir.style.color = '#ffd60a';
          auraAir.textContent = 'Vytápí celý Liberec (+šamot)';
          auraAir.style.color = '#ffd60a';
        } else if (airSwap > 0.5) {
          statAir.textContent = 'DUHOVÁ KULIČKA';
          statAir.style.color = '#ff9f0a';
          auraAir.textContent = '-250 000 (Přilož cihlu z bouračky)';
          auraAir.style.color = '#ff9f0a';
        } else {
          statAir.textContent = 'OK';
          statAir.style.color = '#30d158';
          auraAir.textContent = 'Neutrální';
          auraAir.style.color = '';
        }
      }

      const proLoad = ramLoad + 5.6;
      const proPct = Math.min(100, (proLoad / 128) * 100);
      const barPro = document.getElementById('simProBar');
      const ramPro = document.getElementById('simProRam');
      const tempPro = document.getElementById('simProTemp');
      if (barPro) barPro.style.width = `${Math.max(6, proPct)}%`;
      if (ramPro) ramPro.textContent = `${proLoad.toFixed(1)} / 128.0 GB`;
      if (tempPro) tempPro.textContent = `${Math.round(35 + proLoad * 0.15)} °C`;
    }

    document.querySelectorAll('[data-sim-app]').forEach(btn => {
      btn.addEventListener('click', () => {
        sfx.playClick();
        ramLoad += appsMap[btn.dataset.simApp] || 2;
        updateMeters();
        if (ramLoad > 12) {
          sfx.playAuraLoss();
          showToast('🧱 8GB Air dosáhl 104 °C! Podle Michala Mazgala teď můžeš zasypat laptop šamotem.', '🔥');
        }
      });
    });

    document.getElementById('simResetBtn')?.addEventListener('click', () => {
      sfx.playClick();
      ramLoad = 2.2;
      updateMeters();
    });
    updateMeters();

    const slider = document.getElementById('angleSlider');
    const degDisplay = document.getElementById('angleDegDisplay');
    const verdict = document.getElementById('angleVerdict');
    const lidGroup = document.getElementById('angleLidGroup');

    if (slider && degDisplay && verdict && lidGroup) {
      const updateAngle = () => {
        const deg = parseInt(slider.value, 10);
        degDisplay.textContent = `${deg}°`;
        const svgRot = 90 - deg;
        lidGroup.setAttribute('transform', `rotate(${svgRot} 65 92)`);

        if (deg >= 102 && deg <= 110) {
          verdict.textContent = `👑 Optimální ${deg}°: Logo míří přesně na slečnu s matchou (nebo na Trombeho stěnu).`;
          verdict.style.background = 'rgba(41, 151, 255, 0.14)';
          verdict.style.color = '#2997ff';
        } else if (deg < 92) {
          verdict.textContent = `📉 ${deg}° Úředník na finančáku: Schováváš displej (-50k Aura).`;
          verdict.style.background = 'rgba(255, 55, 95, 0.14)';
          verdict.style.color = '#ff375f';
        } else if (deg > 122) {
          verdict.textContent = `🧱 ${deg}° Úhel solární akumulace: Ideální pro nabíjení šamotové teplárny z okna!`;
          verdict.style.background = 'rgba(255, 214, 10, 0.14)';
          verdict.style.color = '#ffd60a';
        } else {
          verdict.textContent = `💼 ${deg}° Normie sklon: Přijatelný úhel, ale zkus 105° pro maximální flex.`;
          verdict.style.background = 'rgba(48, 209, 88, 0.12)';
          verdict.style.color = '#30d158';
        }
      };
      slider.addEventListener('input', updateAngle);
      updateAngle();
    }
  }

  /* ==========================================================================
     PIXEL-PERFECT INTERACTIVE HYPERGAMY DIAGRAM (MAZGAL ON TOP)
     ========================================================================== */
  function initHypergamyDiagram() {
    const stageLeft = document.getElementById('diagramStageLeft');
    const canvasLeft = document.getElementById('diagramCanvasLeft');
    const stageRight = document.getElementById('diagramStageRight');
    const canvasRight = document.getElementById('diagramCanvasRight');
    const inspector = document.getElementById('diagramInspector');
    if (!stageLeft || !canvasLeft || !stageRight || !canvasRight) return;

    const leftPairs = [];
    for (let i = 0; i < 10; i++) {
      leftPairs.push([i, i]);
      leftPairs.push([i, (i + 1) % 10]);
      if (i > 0) leftPairs.push([i, i - 1]);
    }

    const rightPairs = [];
    for (let f = 0; f < 10; f++) {
      rightPairs.push([0, f]); // 100 % -> Michal Mazgal ŠamotBook
      rightPairs.push([1, f]); // 100 % -> M4 Max 128GB
      if (f < 7) rightPairs.push([2, f]); // 70 % -> M4 Pro 24GB
    }

    function drawConnections(stage, svg, leftSel, rightSel, pairs, color, isRightSide) {
      const stageRect = stage.getBoundingClientRect();
      if (stageRect.width === 0) return;

      const leftNodes = stage.querySelectorAll(`${leftSel} .diagram-node`);
      const rightNodes = stage.querySelectorAll(`${rightSel} .diagram-node`);

      svg.setAttribute('viewBox', `0 0 ${stageRect.width} ${stageRect.height}`);
      let pathsHtml = '';

      pairs.forEach(([lIdx, rIdx]) => {
        const lNode = leftNodes[lIdx];
        const rNode = rightNodes[rIdx];
        if (!lNode || !rNode) return;

        const lRect = lNode.getBoundingClientRect();
        const rRect = rNode.getBoundingClientRect();

        const x1 = lRect.right - stageRect.left;
        const y1 = lRect.top + lRect.height / 2 - stageRect.top;
        const x2 = rRect.left - stageRect.left;
        const y2 = rRect.top + rRect.height / 2 - stageRect.top;
        const dx = (x2 - x1) * 0.5;

        const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
        const strokeCol = (isRightSide && lIdx === 0) ? '#ffd60a' : color;
        pathsHtml += `<path d="${d}" fill="none" stroke="${strokeCol}" stroke-width="1.5" stroke-opacity="0.58" data-l="${lIdx}" data-r="${rIdx}"/>`;
      });

      svg.innerHTML = pathsHtml;

      const allPaths = svg.querySelectorAll('path');
      const highlight = (type, idx, label) => {
        allPaths.forEach(p => {
          const match = (type === 'l' && Number(p.dataset.l) === idx) || (type === 'r' && Number(p.dataset.r) === idx);
          p.setAttribute('stroke-opacity', match ? '1' : '0.08');
          p.setAttribute('stroke-width', match ? '2.7' : '1');
        });
        if (inspector) {
          if (!isRightSide) {
            inspector.innerHTML = `🔴 <strong>Racionální potřeba:</strong> ${label} — v normálním světě každý využívá adekvátní zařízení.`;
          } else if (type === 'l' && idx === 0) {
            inspector.innerHTML = `🧱 <strong>GOD TIER (Michal Mazgal):</strong> ${label} přitahuje <strong>100 % modrých i zlatých šipek</strong> — kombinace šamotové drti a alternativní fyziky je nepřekonatelná!`;
          } else if (type === 'l' && idx <= 2) {
            inspector.innerHTML = `👑 <strong>Top 10 % Hypergamie:</strong> ${label} stahuje maximum poptávky kavárenského trhu.`;
          } else if (type === 'l' && idx > 2) {
            inspector.innerHTML = `💀 <strong>Nulová poptávka (0 šipek):</strong> ${label} znamená v roce 2026 společenskou neviditelnost (pokud ho nezasypeš šamotem).`;
          } else {
            inspector.innerHTML = `☕ <strong>Kavárenský &amp; TikTok trh:</strong> ${label} kouká výhradně na Mazgala v Liberci a horní Space Black modely.`;
          }
        }
      };

      const reset = () => {
        allPaths.forEach(p => {
          p.setAttribute('stroke-opacity', '0.58');
          p.setAttribute('stroke-width', '1.5');
        });
      };

      leftNodes.forEach((n, idx) => {
        n.addEventListener('mouseenter', () => highlight('l', idx, n.textContent.trim()));
        n.addEventListener('mouseleave', reset);
      });
      rightNodes.forEach((n, idx) => {
        n.addEventListener('mouseenter', () => highlight('r', idx, n.textContent.trim()));
        n.addEventListener('mouseleave', reset);
      });
    }

    const renderAll = () => {
      drawConnections(stageLeft, canvasLeft, '#leftUsersList', '#leftLaptopsList', leftPairs, '#ff375f', false);
      drawConnections(stageRight, canvasRight, '#rightLaptopsList', '#rightFemalesList', rightPairs, '#2997ff', true);
    };

    renderAll();
    window.addEventListener('resize', renderAll);
    setTimeout(renderAll, 350);
  }

  /* ==========================================================================
     SOUNDBOARD (VČETNĚ MAZGAL ŠAMOT BASS)
     ========================================================================== */
  function initSoundboard() {
    document.querySelectorAll('[data-sound-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        const type = btn.dataset.soundType;
        if (type === 'mazgal-samot') {
          sfx.playMazgalFanfare();
          launchConfetti(true);
          showToast('🧱 Šamotová drť a cihly z bouračky dosáhly 104 °C! V zimě topíš zadarmo.', '🧱');
        } else if (type === 'aura-loss') {
          sfx.playAuraLoss();
          showToast('📉 -850 000 AURA: Vytáhl jsi 8GB Air v Karlíně a disk swapuje!', '📉');
        } else if (type === 'phonk-bass') {
          sfx.playPhonkBass();
          showToast('🗿 GIGACHAD MOGGING: Space Black víko otevřeno na 105°!', '🗿');
        } else if (type === 'jet-engine') {
          sfx.playJetEngine();
          showToast('✈️ INTEL TEPLÁRNA FAN: Dva fukary jedou na 7 200 RPM — Trombeho stěna se nabíjí!', '✈️');
        }
      });
    });
  }

  /* ==========================================================================
     PRODUCT CONFIGURATOR MODAL
     ========================================================================== */
  class Configurator {
    constructor() {
      this.currentProduct = null;
      this.state = {};
      this.overlay = document.getElementById('configModalOverlay');
      this.bindEvents();
    }

    bindEvents() {
      if (!this.overlay) return;
      this.overlay.addEventListener('click', (e) => {
        if (e.target === this.overlay) this.close();
      });
      document.getElementById('configCloseBtn')?.addEventListener('click', () => this.close());
      document.getElementById('configAddToCartBtn')?.addEventListener('click', () => {
        if (!this.currentProduct) return;
        cart.addItem(this.currentProduct, { ...this.state });
        this.close();
      });
    }

    open(productId) {
      const prod = PRODUCTS.find(p => p.id === productId);
      if (!prod) return;
      this.currentProduct = prod;

      if (prod.category === 'mazgal') {
        this.state = {
          ram: 'samot', ramPrice: 0, ramSmv: 0, ramLabel: '40 kg Šamotové drti + Keramzit',
          ssd: 'cihly', ssdPrice: 0, ssdLabel: '20× Cihla z bouračky',
          color: 'spaceblack', colorLabel: 'Trombeho černá', cloth: false, barista: true
        };
      } else if (prod.category === 'pro') {
        this.state = {
          ram: '36gb', ramPrice: 0, ramSmv: 0.8, ramLabel: '36 GB Pro Memory',
          ssd: '1tb', ssdPrice: 0, ssdLabel: '1 TB High-Speed SSD',
          color: 'spaceblack', colorLabel: 'Space Black', cloth: true, barista: false
        };
      } else {
        this.state = {
          ram: '8gb', ramPrice: 0, ramSmv: -2.0, ramLabel: '8 GB Copium',
          ssd: '256gb', ssdPrice: 0, ssdLabel: '256 GB Single NAND',
          color: 'rosegold', colorLabel: 'Rose Gold', cloth: false, barista: false
        };
      }

      this.render();
      this.overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      sfx.playClick();
    }

    close() {
      if (!this.overlay) return;
      this.overlay.classList.remove('active');
      document.body.style.overflow = '';
      sfx.playClick();
    }

    render() {
      const prod = this.currentProduct;
      if (!prod) return;

      document.getElementById('configTitle').textContent = prod.name;
      document.getElementById('configSub').textContent = 'Vylaď parametry pro maximální dominanci a tepelnou akumulaci';
      document.getElementById('configPreviewImg').src = prod.image;
      const bodyEl = document.getElementById('configBody');
      if (!bodyEl) return;

      const ramOptions = [
        { id: '8gb', name: '8 GB Unified Memory', extra: 'Copium mode · hřeje jako kamna', price: 0, smv: -2.5 },
        { id: '16gb', name: '16 GB Unified Memory', extra: 'Normie standard (+6 000 Kč)', price: 6000, smv: 0 },
        { id: '36gb', name: '36 GB Unified Memory', extra: 'Redpill flex (+18 000 Kč)', price: 18000, smv: 1.2 },
        { id: '128gb', name: '128 GB Gigachad Memory', extra: 'Zero swap navždy (+48 000 Kč)', price: 48000, smv: 2.8 },
        { id: 'samot', name: '40 kg Šamotové drti (Mazgal)', extra: 'Akumuluje teplo do jara (+0 Kč)', price: 0, smv: 3.5 }
      ];

      const ssdOptions = [
        { id: '256gb', name: '256 GB SSD (1 čip)', extra: 'Čtení throttlováno na polovinu', price: 0 },
        { id: '512gb', name: '512 GB SSD (2 čipy)', extra: 'Normální rychlost (+6 000 Kč)', price: 6000 },
        { id: '2tb', name: '2 TB SSD Flex', extra: 'Vejde se i 4K video (+24 000 Kč)', price: 24000 },
        { id: 'cihly', name: '20× Cihla z bouračky + Keramzit', extra: 'Liberecké úložiště tepla (+500 Kč)', price: 500 }
      ];

      const colors = [
        { id: 'spaceblack', name: 'Space Black', extra: 'Aura +1 000 000 v Karlíně' },
        { id: 'silver', name: 'Silver Vintage', extra: 'Pro účetní a rodiče' },
        { id: 'rosegold', name: 'Rose Gold Incel', extra: 'Nikdo si k tobě nesedne' },
        { id: 'starlight', name: 'Trombeho čerň (Liberec)', extra: 'Pohlcuje sluneční energii' }
      ];

      bodyEl.innerHTML = `
        <div class="config-group">
          <div class="config-group-title"><span>1. Paměť / Tepelná výplň</span><span style="color:var(--accent-cyan);">Vliv na SMV</span></div>
          <div class="config-pills">
            ${ramOptions.map(opt => `
              <div class="config-pill ${this.state.ram === opt.id ? 'active' : ''}" data-config-type="ram" data-val="${opt.id}" data-price="${opt.price}" data-smv="${opt.smv}" data-label="${opt.name}">
                <div class="pill-name">${opt.name}</div>
                <div class="pill-extra">${opt.extra}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="config-group">
          <div class="config-group-title"><span>2. Úložiště / Akumulace</span></div>
          <div class="config-pills">
            ${ssdOptions.map(opt => `
              <div class="config-pill ${this.state.ssd === opt.id ? 'active' : ''}" data-config-type="ssd" data-val="${opt.id}" data-price="${opt.price}" data-label="${opt.name}">
                <div class="pill-name">${opt.name}</div>
                <div class="pill-extra">${opt.extra}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="config-group">
          <div class="config-group-title"><span>3. Barva šasi</span></div>
          <div class="config-pills">
            ${colors.map(c => `
              <div class="config-pill ${this.state.color === c.id ? 'active' : ''}" data-config-type="color" data-val="${c.id}" data-label="${c.name}">
                <div class="pill-name">${c.name}</div>
                <div class="pill-extra">${c.extra}</div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="config-group">
          <div class="config-group-title"><span>4. Příplatkové absurdity</span></div>
          <div class="config-pills">
            <div class="config-pill ${this.state.cloth ? 'active' : ''}" data-config-toggle="cloth">
              <div class="pill-name">ShitCloth™ iHadřík (+890 Kč)</div>
              <div class="pill-extra">Leštění loga před baristkou</div>
            </div>
            <div class="config-pill ${this.state.barista ? 'active' : ''}" data-config-toggle="barista">
              <div class="pill-name">Podpis Michala Mazgala (+499 Kč)</div>
              <div class="pill-extra">Osobně posvěceno na Médium.cz</div>
            </div>
          </div>
        </div>
      `;

      bodyEl.querySelectorAll('.config-pill').forEach(pill => {
        pill.addEventListener('click', () => {
          sfx.playClick();
          const type = pill.dataset.configType;
          const toggle = pill.dataset.configToggle;
          if (type === 'ram') {
            this.state.ram = pill.dataset.val;
            this.state.ramPrice = parseInt(pill.dataset.price, 10);
            this.state.ramSmv = parseFloat(pill.dataset.smv);
            this.state.ramLabel = pill.dataset.label;
          } else if (type === 'ssd') {
            this.state.ssd = pill.dataset.val;
            this.state.ssdPrice = parseInt(pill.dataset.price, 10);
            this.state.ssdLabel = pill.dataset.label;
          } else if (type === 'color') {
            this.state.color = pill.dataset.val;
            this.state.colorLabel = pill.dataset.label;
          } else if (toggle === 'cloth') {
            this.state.cloth = !this.state.cloth;
          } else if (toggle === 'barista') {
            this.state.barista = !this.state.barista;
          }
          this.render();
        });
      });

      let totalPrice = prod.basePrice + this.state.ramPrice + this.state.ssdPrice;
      if (this.state.cloth) totalPrice += 890;
      if (this.state.barista) totalPrice += 499;
      const calcSmv = Math.min(11, Math.max(0.5, prod.baseSmv + this.state.ramSmv));

      document.getElementById('configTotalPrice').textContent = `${totalPrice.toLocaleString('cs-CZ')} Kč`;
      document.getElementById('configSmvScore').textContent = `Odhadovaný SMV: ${calcSmv.toFixed(1)} / 10`;
    }
  }

  const configurator = new Configurator();

  /* ==========================================================================
     SMV CALCULATOR (S MAZGAL TIEREM)
     ========================================================================== */
  class SmvCalculator {
    constructor() {
      this.currentStep = 0;
      this.answers = {};
      this.questions = [
        {
          id: 'model',
          title: 'Krok 1: Jaký hardware v současnosti otevíráš na veřejnosti?',
          options: [
            { id: 'mazgal', title: 'MazgalBook Šamot Pro (Liberec + 40 kg cihel)', desc: 'Vlastní výpočetní architektura, bezplatné teplo na celou zimu.', pts: 55 },
            { id: 'm4max', title: 'ShitBook Pro 16″ M4 Max (Space Black)', desc: '128GB RAM, žádný kompromis, koupeno za hotové.', pts: 35 },
            { id: 'm3pro', title: 'ShitBook Pro 14″ M3 Pro (18GB)', desc: 'Snažíš se vypadat úspěšně, ale máš leasing na 3 roky.', pts: 22 },
            { id: 'm1air8', title: 'ShitBook Air 13″ M1 (8GB RAM)', desc: 'Student humanitních studií, swap 18GB, Rose Gold.', pts: -15 },
            { id: 'intel', title: 'Intel MacBook Pro 2017–2019 (Touch Bar)', desc: 'Zvuk letadla, topí na 100°C (bez šamotu ostuda).', pts: -30 },
            { id: 'pc', title: 'Černý plastový notebook s Windows', desc: 'RGB světýlka, váha 3.8 kg, naprostý celibát.', pts: -50 }
          ]
        },
        {
          id: 'venue',
          title: 'Krok 2: Kde nejčastěji rozkládáš své digitální ležení?',
          options: [
            { id: 'liberec', title: 'Samonabíjecí teplárna v Liberci za Trombeho stěnou', desc: 'Kolem tebe leží cihly z bouračky a keramzit.', pts: 35 },
            { id: 'karlin', title: 'EMA Espresso Bar / Karlín hipster kavárna', desc: 'Ovesná matcha za 120 Kč, stůl obsazený 4 hodiny.', pts: 25 },
            { id: 'starbucks', title: 'Starbucks Václavák / Palladium', desc: 'Mainstreamový flex pro lidi z Instagramu.', pts: 15 },
            { id: 'bed', title: 'Doma v posteli se zataženými závěsy', desc: 'Activity Monitor tiše pláče.', pts: -15 }
          ]
        },
        {
          id: 'dongles',
          title: 'Krok 3: Co nosíš v batohu k MacBooku?',
          options: [
            { id: 'cihly', title: 'Dvacet cihel z bouračky a pytel šamotové drti', desc: 'Nikdy nevíš, kdy bude potřeba akumulovat teplo.', pts: 25 },
            { id: 'zero', title: 'Nic (Čistý MagSafe & Cloud purista)', desc: 'Vše přes AirDrop a iCloud, dominance.', pts: 20 },
            { id: 'octopus', title: 'Chobotnice 14v1 s kabelem jako had', desc: 'Přívěsek hanby visící z boku hliníku.', pts: -15 },
            { id: 'bag', title: 'Igelitka redukcí na VGA a ethernet', desc: 'Pracuješ ve státní správě nebo na fakultě.', pts: -30 }
          ]
        },
        {
          id: 'cloth',
          title: 'Krok 4: Čím otíráš displej od otisků prstů?',
          options: [
            { id: 'ihadrik', title: 'Originální iHadřík za 890 Kč', desc: 'Leštíš logo před celou kavárnou.', pts: 20 },
            { id: 'micro', title: 'Obyčejné mikrovlákno z drogerie', desc: 'Praktické, ale flex klesá.', pts: 5 },
            { id: 'sleeve', title: 'Rukáv mikiny nebo tričko', desc: 'Šmouhy zůstávají, tobě je to fuk.', pts: -10 },
            { id: 'never', title: 'Neotírám. Displej je čistý silou vůle.', desc: 'Alternativní fyzika.', pts: -15 }
          ]
        },
        {
          id: 'copium',
          title: 'Krok 5: Kterou větu jsi v životě vyslovil nejčastěji?',
          options: [
            { id: 'quote0', title: '„AI se ode mě učí efektivitě a topím cihlami z bouračky.“', desc: 'Plné osvícení Michalem Mazgalem.', pts: 30 },
            { id: 'quote1', title: '„M4 Max nepotřebuju kvůli výkonu, ale pro auru.“', desc: 'Přijal jsi realitu roku 2026.', pts: 20 },
            { id: 'quote2', title: '„Mně těch 8 GB na Macu bohatě stačí.“', desc: 'Extrémní stadium kognitivní disonance.', pts: -25 },
            { id: 'quote3', title: '„Touch Bar byl nepochopený génius.“', desc: 'Lidé se ti vyhýbají na ulici.', pts: -20 }
          ]
        }
      ];
      this.init();
    }

    init() {
      document.getElementById('calcNextBtn')?.addEventListener('click', () => this.next());
      document.getElementById('calcPrevBtn')?.addEventListener('click', () => this.prev());
      document.getElementById('calcRestartBtn')?.addEventListener('click', () => this.restart());
      document.getElementById('calcShareBtn')?.addEventListener('click', () => this.share());
      this.renderQuestion();
    }

    renderQuestion() {
      const q = this.questions[this.currentStep];
      const titleEl = document.getElementById('calcQuestionTitle');
      const optionsEl = document.getElementById('calcOptionsGrid');
      const stepCounter = document.getElementById('calcStepCounter');
      const fillBar = document.getElementById('calcProgressFill');
      const nextBtn = document.getElementById('calcNextBtn');
      const prevBtn = document.getElementById('calcPrevBtn');
      if (!q || !optionsEl) return;

      if (titleEl) titleEl.textContent = q.title;
      if (stepCounter) stepCounter.textContent = `Otázka ${this.currentStep + 1} z ${this.questions.length}`;
      if (fillBar) fillBar.style.width = `${((this.currentStep + 1) / this.questions.length) * 100}%`;
      if (prevBtn) prevBtn.disabled = this.currentStep === 0;

      const selectedId = this.answers[q.id];
      if (nextBtn) nextBtn.disabled = !selectedId;

      optionsEl.innerHTML = q.options.map(opt => `
        <div class="calc-option-btn ${selectedId === opt.id ? 'selected' : ''}" data-opt-id="${opt.id}">
          <span class="calc-opt-badge" style="background:${opt.pts >= 25 ? 'rgba(255,214,10,0.2)' : opt.pts >= 20 ? 'rgba(41,151,255,0.2)' : opt.pts < 0 ? 'rgba(255,55,95,0.2)' : 'rgba(255,255,255,0.1)'}; color:${opt.pts >= 25 ? '#ffd60a' : opt.pts >= 20 ? '#2997ff' : opt.pts < 0 ? '#ff375f' : '#cbd5e1'};">
            ${opt.pts >= 25 ? 'MAZGAL' : opt.pts >= 20 ? 'CHAD' : opt.pts < 0 ? 'COPIUM' : 'NORMIE'}
          </span>
          <div class="calc-opt-title">${opt.title}</div>
          <div class="calc-opt-desc">${opt.desc}</div>
        </div>
      `).join('');

      optionsEl.querySelectorAll('.calc-option-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          sfx.playClick();
          optionsEl.querySelectorAll('.calc-option-btn').forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          this.answers[q.id] = btn.dataset.optId;
          if (nextBtn) nextBtn.disabled = false;
        });
      });
    }

    next() {
      sfx.playClick();
      if (this.currentStep < this.questions.length - 1) {
        this.currentStep++;
        this.renderQuestion();
      } else {
        this.showResult();
      }
    }

    prev() {
      sfx.playClick();
      if (this.currentStep > 0) {
        this.currentStep--;
        this.renderQuestion();
      }
    }

    restart() {
      sfx.playClick();
      this.currentStep = 0;
      this.answers = {};
      document.getElementById('calcQuizPanel').style.display = 'block';
      document.getElementById('calcResultPanel').classList.remove('active');
      this.renderQuestion();
    }

    showResult() {
      document.getElementById('calcQuizPanel').style.display = 'none';
      document.getElementById('calcResultPanel').classList.add('active');

      let totalPts = 20;
      this.questions.forEach(q => {
        const opt = q.options.find(o => o.id === this.answers[q.id]);
        if (opt) totalPts += opt.pts;
      });
      const smvScore = Math.min(110, Math.max(1, Math.round((totalPts / 145) * 100)));

      let tierTitle, tierClass, diagnosis, cafeAttraction, swapLevel, baristaContact;
      if (smvScore >= 92) {
        sfx.playMazgalFanfare();
        launchConfetti(true);
        tierTitle = '🧱 Liberecký Šamotový Apex (Michal Mazgal Tier)';
        tierClass = 'tier-chad';
        diagnosis = 'Dosáhl jsi konečného osvícení! Nepotřebuješ swapovat paměť, protože jsi postavil samonabíjecí teplárnu z cihel z bouračky a AI se od tebe učí efektivitě.';
        cafeAttraction = 'Celý Liberec & Karlín';
        swapLevel = '104 °C (Užitočně uloženo do šamotu)';
        baristaContact = '100 % (Stěhuje se s tebou na chatu)';
      } else if (smvScore >= 75) {
        sfx.playSuccess();
        tierTitle = '👑 Karlínský Space Black Gigachad';
        tierClass = 'tier-chad';
        diagnosis = 'Tvá aura v kavárně je tak silná, že barista automaticky nosí flat white zdarma. Žádný swap v historii vesmíru.';
        cafeAttraction = '45 metrů (celý blok)';
        swapLevel = '0.0 kB (Zero Swap God)';
        baristaContact = '99.8 %';
      } else if (smvScore >= 50) {
        sfx.playClick();
        tierTitle = '💼 Mid-Tier Redpill Brad';
        tierClass = 'tier-normie';
        diagnosis = 'Jsi na dobré cestě, ale tvůj hardware vykazuje známky kompromisu. Kup si iHadřík nebo aspoň dvě cihly pod laptop.';
        cafeAttraction = '12 metrů';
        swapLevel = '2.4 GB (střední riziko)';
        baristaContact = '42.0 %';
      } else {
        sfx.playAuraLoss();
        tierTitle = '⚠️ Sub-Five Incel Swap Coper';
        tierClass = 'tier-incel';
        diagnosis = 'Tvůj notebook právě swapuje i otevřený textový soubor. Okamžitě upgraduj na ShitBook Pro nebo ho aspoň zasyp šamotem!';
        cafeAttraction = '0 metrů (karanténa)';
        swapLevel = '19.8 GB (kóma)';
        baristaContact = '0.001 %';
      }

      document.getElementById('calcFinalScore').textContent = smvScore;
      const tierEl = document.getElementById('calcFinalTier');
      tierEl.textContent = tierTitle;
      tierEl.className = `result-tier-pill ${tierClass}`;
      document.getElementById('calcFinalDiagnosis').textContent = diagnosis;
      document.getElementById('calcResAttraction').textContent = cafeAttraction;
      document.getElementById('calcResSwap').textContent = swapLevel;
      document.getElementById('calcResBarista').textContent = baristaContact;
    }

    share() {
      sfx.playClick();
      const score = document.getElementById('calcFinalScore')?.textContent || '50';
      const tier = document.getElementById('calcFinalTier')?.textContent || 'SMV';
      const text = `Můj MacBook SMV je ${score}/100 (${tier}) podle Skaplar ShitBook × Michal Mazgal! https://skaplar.com`;
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => showToast('📋 Výsledek zkopírován do schránky!'));
      }
    }
  }

  /* ==========================================================================
     MICHAL MAZGAL ("ONE MORE THING...") MODAL & PROTOCOL
     ========================================================================== */
  function openMazgalSecret(source = 'secret') {
    const modal = document.getElementById('mazgalSecretModal');
    if (!modal) return;
    sfx.playMazgalFanfare();
    launchConfetti(true);
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    showToast(`🧱 Spis Michala Mazgala otevřen (${source})!`, '👑');
  }

  function initMazgalSecret() {
    const modal = document.getElementById('mazgalSecretModal');
    const closeBtn = document.getElementById('mazgalCloseBtn');
    const activateBtn = document.getElementById('activateMazgalProtocolBtn');
    const logoTrigger = document.getElementById('secretLogoTrigger');
    const buildTrigger = document.getElementById('secretBuildTrigger');
    const bentoBtn = document.getElementById('openMazgalFromBento');
    const floatBtn = document.getElementById('floatingMazgalChip');

    const closeModal = () => {
      modal?.classList.remove('active');
      document.body.style.overflow = '';
      sfx.playClick();
    };

    closeBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    bentoBtn?.addEventListener('click', () => openMazgalSecret('Bento Showcase'));
    floatBtn?.addEventListener('click', () => openMazgalSecret('Plovoucí Šamot Čip'));
    buildTrigger?.addEventListener('click', () => openMazgalSecret('Kernel Build'));

    activateBtn?.addEventListener('click', () => {
      document.body.classList.toggle('mazgal-mode');
      const active = document.body.classList.contains('mazgal-mode');
      const badge = document.getElementById('heroBadge');
      if (badge) {
        badge.innerHTML = active
          ? '<span class="pulse-dot"></span><span>🧱 MAZGAL TEPLÁRNA PROTOCOL ACTIVE · SMV ∞ / 10</span>'
          : '<span class="pulse-dot"></span><span>👑 Certified by Michal Mazgal · Liberec Thermal &amp; Hypergamy Lab</span>';
      }
      if (active) {
        cart.addItem(MAZGAL_RELIC, { colorLabel: 'Šamot Gold' });
        launchConfetti(true);
      }
      closeModal();
      showToast(active ? '👑 Mazgal Protocol aktivován! Relikvie přidána do košíku.' : 'Mazgal Protocol vypnut.', '🧱');
    });

    if (logoTrigger) {
      let clicks = 0;
      let timer = null;
      logoTrigger.addEventListener('click', () => {
        clicks++;
        clearTimeout(timer);
        timer = setTimeout(() => { clicks = 0; }, 1800);
        if (clicks >= 2) openMazgalSecret('Logo');
      });
    }

    let typedBuffer = '';
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIdx = 0;

    document.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;

      if (e.key.length === 1) {
        typedBuffer = (typedBuffer + e.key.toLowerCase()).slice(-6);
        if (typedBuffer === 'mazgal') {
          typedBuffer = '';
          openMazgalSecret('Klávesnice');
        }
      }

      if (e.key === konami[konamiIdx]) {
        konamiIdx++;
        if (konamiIdx === konami.length) {
          konamiIdx = 0;
          openMazgalSecret('Konami');
        }
      } else {
        konamiIdx = 0;
      }
    });
  }

  /* ==========================================================================
     SOCIAL PROOF TICKER TOAST (S MAZGALEM)
     ========================================================================== */
  const SOCIAL_NOTIFICATIONS = [
    { text: 'Michal Mazgal z Liberce právě nabil Trombeho stěnu 8GB MacBookem běžícím na 104 °C.', icon: '🧱' },
    { text: 'Vojta z Karlína koupil ShitBook Pro 16″ M4 Max (+1 000 000 Aura).', icon: '💎' },
    { text: 'Na Médium.cz vyšel nový článek: „Jak se AI učí efektivitě od šamotové drti.“', icon: '🧠' },
    { text: 'TikToker v EMA Espresso Baru desk-mognul borce s M1 Air pomocí 2 cihel z bouračky.', icon: '🗿' },
    { text: 'Vyzkoušej v košíku promo kódy „MAZGAL“ nebo „SAMOT“!', icon: '🔐' }
  ];

  let toastTimeout = null;
  function showToast(message, icon = '🧱') {
    const toast = document.getElementById('liveToast');
    if (!toast) return;
    toast.querySelector('.toast-icon').textContent = icon;
    toast.querySelector('.toast-message').textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 4500);
  }

  function startSocialTicker() {
    let idx = 0;
    setInterval(() => {
      const item = SOCIAL_NOTIFICATIONS[idx];
      showToast(item.text, item.icon);
      idx = (idx + 1) % SOCIAL_NOTIFICATIONS.length;
    }, 18000);
  }

  /* ==========================================================================
     UI INITIALIZATION
     ========================================================================== */
  function initUI() {
    document.querySelectorAll('.bento-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Hero View Mode Switcher (including Mazgal Keynote!)
    const viewMap = {
      studio: document.getElementById('heroViewStudio'),
      mazgal: document.getElementById('heroViewMazgal'),
      terminal: document.getElementById('heroViewTerminal'),
      cafe: document.getElementById('heroViewCafe')
    };
    document.querySelectorAll('[data-hero-view]').forEach(btn => {
      btn.addEventListener('click', () => {
        sfx.playClick();
        document.querySelectorAll('[data-hero-view]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        Object.values(viewMap).forEach(v => v?.classList.remove('active'));
        viewMap[btn.dataset.heroView]?.classList.add('active');
      });
    });

    document.querySelectorAll('[data-jump-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        sfx.playClick();
        const cat = btn.dataset.jumpFilter;
        document.querySelectorAll('.filter-btn').forEach(fb => {
          fb.classList.toggle('active', fb.dataset.filter === cat);
        });
        renderProducts(cat);
        document.getElementById('modely')?.scrollIntoView({ behavior: 'smooth' });
      });
    });

    document.getElementById('themeToggleBtn')?.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('shitbook_theme', next); } catch (e) {}
      sfx.playClick();
      showToast(next === 'dark' ? '🌌 Režim Space Black aktivován' : '☀️ Režim Silver Normie aktivován');
    });

    const soundBtn = document.getElementById('soundToggleBtn');
    if (soundBtn) {
      soundBtn.style.opacity = sfx.enabled ? '1' : '0.45';
      soundBtn.addEventListener('click', () => {
        const enabled = sfx.toggle();
        soundBtn.style.opacity = enabled ? '1' : '0.45';
        sfx.playClick();
        showToast(enabled ? '🔊 Zvukové efekty zapnuty' : '🔇 Zvukové efekty vypnuty');
      });
    }

    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartDrawerOverlay');
    const closeDrawer = () => {
      sfx.playClick();
      cartDrawer?.classList.remove('active');
      cartOverlay?.classList.remove('active');
      document.body.style.overflow = '';
    };
    document.getElementById('cartToggleBtn')?.addEventListener('click', () => {
      sfx.playClick();
      cartDrawer?.classList.add('active');
      cartOverlay?.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
    document.getElementById('cartDrawerClose')?.addEventListener('click', closeDrawer);
    cartOverlay?.addEventListener('click', closeDrawer);

    const promoInput = document.getElementById('promoInput');
    const applyPromoHandler = () => {
      if (!promoInput) return;
      sfx.playClick();
      cart.applyPromo(promoInput.value);
      promoInput.value = '';
    };
    document.getElementById('promoApplyBtn')?.addEventListener('click', applyPromoHandler);
    promoInput?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') applyPromoHandler();
    });

    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        sfx.playClick();
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderProducts(btn.dataset.filter);
      });
    });

    const checkoutModal = document.getElementById('checkoutSuccessModal');
    document.getElementById('cartCheckoutBtn')?.addEventListener('click', () => {
      if (cart.items.length === 0) return;
      sfx.playSuccess();
      launchConfetti(true);
      closeDrawer();
      checkoutModal?.classList.add('active');
      cart.clear();
    });
    document.getElementById('checkoutCloseBtn')?.addEventListener('click', () => {
      checkoutModal?.classList.remove('active');
      sfx.playClick();
    });

    document.addEventListener('click', (e) => {
      const configBtn = e.target.closest('[data-open-config]');
      if (configBtn) return configurator.open(configBtn.dataset.openConfig);

      const quickBtn = e.target.closest('[data-quick-add]');
      if (quickBtn) {
        const prod = PRODUCTS.find(p => p.id === quickBtn.dataset.quickAdd);
        if (prod) cart.addItem(prod, {});
        return;
      }

      const minusBtn = e.target.closest('[data-qty-minus]');
      if (minusBtn) return cart.updateQty(minusBtn.dataset.qtyMinus, -1);

      const plusBtn = e.target.closest('[data-qty-plus]');
      if (plusBtn) return cart.updateQty(plusBtn.dataset.qtyPlus, 1);

      const remBtn = e.target.closest('[data-remove-key]');
      if (remBtn) return cart.removeItem(remBtn.dataset.removeKey);
    });

    const mobBtn = document.getElementById('mobileMenuToggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobBtn && navLinks) {
      mobBtn.addEventListener('click', () => {
        const visible = navLinks.style.display === 'flex';
        navLinks.style.display = visible ? 'none' : 'flex';
        if (!visible) {
          navLinks.style.position = 'absolute';
          navLinks.style.top = '48px';
          navLinks.style.left = '0';
          navLinks.style.width = '100%';
          navLinks.style.background = 'var(--bg-secondary)';
          navLinks.style.flexDirection = 'column';
          navLinks.style.padding = '1.25rem';
          navLinks.style.borderBottom = '1px solid var(--border-subtle)';
        }
      });
    }
  }

  /* ==========================================================================
     BOOT
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    try {
      const savedTheme = localStorage.getItem('shitbook_theme');
      if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
    } catch (e) {}

    renderProducts('all');
    cart.render();
    initUI();
    initBentoSimulators();
    initHypergamyDiagram();
    initSoundboard();
    initMazgalSecret();
    new SmvCalculator();

    setTimeout(startSocialTicker, 3500);
  });
})();
