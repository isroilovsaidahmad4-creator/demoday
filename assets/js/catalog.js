(function () {
  const SVG_MAP = {
    family: `<svg viewBox="0 0 390 165" class="car-svg"><defs><linearGradient id="gf" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f5c24b"/><stop offset="60%" stop-color="#28d7ff"/><stop offset="100%" stop-color="#192c4d"/></linearGradient></defs><ellipse cx="195" cy="138" rx="164" ry="18" fill="rgba(40,215,255,0.2)"/><path d="M34 118 L58 78 Q76 52 114 50 L252 50 Q292 54 322 82 L352 108 L352 128 L34 128 Z" fill="url(#gf)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/><path d="M102 58 L248 58 L290 84 L98 84 Z" fill="rgba(7,12,24,0.78)"/><circle cx="106" cy="130" r="21" fill="#080d16" stroke="#f5c24b" stroke-width="3"/><circle cx="292" cy="130" r="21" fill="#080d16" stroke="#f5c24b" stroke-width="3"/></svg>`,
    suv: `<svg viewBox="0 0 390 165" class="car-svg"><defs><linearGradient id="gs" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#20db9f"/><stop offset="60%" stop-color="#f5c24b"/><stop offset="100%" stop-color="#162846"/></linearGradient></defs><ellipse cx="195" cy="138" rx="164" ry="18" fill="rgba(32,219,159,0.2)"/><path d="M36 116 L60 72 Q74 50 106 48 L230 48 Q264 50 284 74 L336 96 L350 128 L36 128 Z" fill="url(#gs)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/><path d="M86 72 L112 57 L224 57 L264 76 Z" fill="rgba(7,12,24,0.78)"/><circle cx="108" cy="130" r="22" fill="#080d16" stroke="#20db9f" stroke-width="3"/><circle cx="294" cy="130" r="22" fill="#080d16" stroke="#20db9f" stroke-width="3"/></svg>`,
    electric: `<svg viewBox="0 0 390 165" class="car-svg"><defs><linearGradient id="ge" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#28d7ff"/><stop offset="65%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#14233d"/></linearGradient></defs><ellipse cx="195" cy="138" rx="164" ry="18" fill="rgba(40,215,255,0.24)"/><path d="M32 120 Q42 88 74 76 L124 54 Q158 44 198 46 L274 60 Q328 74 354 108 L354 128 L32 128 Z" fill="url(#ge)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/><path d="M118 61 L194 53 L258 68 L134 74 Z" fill="rgba(7,12,24,0.78)"/><circle cx="106" cy="130" r="21" fill="#080d16" stroke="#28d7ff" stroke-width="3"/><circle cx="292" cy="130" r="21" fill="#080d16" stroke="#28d7ff" stroke-width="3"/></svg>`,
    sport: `<svg viewBox="0 0 390 165" class="car-svg"><defs><linearGradient id="gp" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ff6b8b"/><stop offset="60%" stop-color="#f5c24b"/><stop offset="100%" stop-color="#1d2238"/></linearGradient></defs><ellipse cx="195" cy="138" rx="164" ry="18" fill="rgba(255,107,139,0.2)"/><path d="M24 122 L64 90 L136 58 L238 54 L316 84 L360 110 L358 128 L24 128 Z" fill="url(#gp)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/><path d="M138 65 L228 61 L284 86 L146 84 Z" fill="rgba(7,12,24,0.78)"/><circle cx="104" cy="130" r="21" fill="#080d16" stroke="#ff6b8b" stroke-width="3"/><circle cx="294" cy="130" r="21" fill="#080d16" stroke="#ff6b8b" stroke-width="3"/></svg>`,
    executive: `<svg viewBox="0 0 390 165" class="car-svg"><defs><linearGradient id="gx" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e2e8f0"/><stop offset="55%" stop-color="#f5c24b"/><stop offset="100%" stop-color="#17253d"/></linearGradient></defs><ellipse cx="195" cy="138" rx="164" ry="18" fill="rgba(245,194,75,0.2)"/><path d="M30 120 L56 82 Q76 58 112 54 L268 54 Q306 58 330 84 L358 108 L358 128 L30 128 Z" fill="url(#gx)" stroke="rgba(255,255,255,0.35)" stroke-width="1.5"/><path d="M98 62 L264 62 L302 86 L94 86 Z" fill="rgba(7,12,24,0.78)"/><circle cx="106" cy="130" r="21" fill="#080d16" stroke="#f5c24b" stroke-width="3"/><circle cx="292" cy="130" r="21" fill="#080d16" stroke="#f5c24b" stroke-width="3"/></svg>`
  };

  const DEFAULT_CARS = [
    { id: 's9', name: 'VELOCE S9 Hybrid', cat: 'family', seats: 5, trunk: 540, price: 46500, hp: 268, fuel: '4.8 L/100km', safety: '5★ Euro NCAP', stock: 7, tag: 'Oila tanlovi', note: '2 ta ISOFIX, aravacha sig‘adigan 540 L yukxona va yumshoq osma.' },
    { id: 'x7', name: 'VELOCE X7 AWD', cat: 'suv', seats: 7, trunk: 780, price: 62000, hp: 340, fuel: '6.6 L/100km', safety: '5★ 7-o‘rinli', stock: 4, tag: 'Katta oila', note: '3 qatorli o‘rindiq, 360° kamera va qishki AWD barqarorligi.' },
    { id: 'ev', name: 'VELOCE Volt EV', cat: 'electric', seats: 5, trunk: 510, price: 54900, hp: 402, fuel: '610 km zaxira', safety: '5★ NCAP', stock: 5, tag: 'Ekologik', note: 'Maktab va shahar safarlarida mutlaqo jim va tejamkor.' },
    { id: 'c5', name: 'VELOCE City 5', cat: 'family', seats: 5, trunk: 460, price: 31800, hp: 195, fuel: '4.2 L/100km', safety: '5★ Shahar', stock: 9, tag: 'Qulay byudjet', note: 'Kundalik maktab marshrutlari va oson parkovka uchun.' },
    { id: 'rl', name: 'VELOCE Royal L', cat: 'executive', seats: 5, trunk: 560, price: 94000, hp: 445, fuel: '6.2 L/100km', safety: '5★ VIP', stock: 3, tag: 'Biznes klass', note: 'Orqa qatorda alohida qulaylik, pardalar va ventilyatsiya.' },
    { id: 'gt', name: 'VELOCE GT Coupe', cat: 'sport', seats: 4, trunk: 340, price: 78000, hp: 490, fuel: '7.9 L/100km', safety: '5★ Sport', stock: 2, tag: 'Dinamik', note: 'Faol tormoz va yuqori aniqlikdagi boshqaruv.' }
  ];

  function getCars() {
    const saved = JSON.parse(localStorage.getItem('veloce_cars_v4') || 'null');
    if (!saved) {
      localStorage.setItem('veloce_cars_v4', JSON.stringify(DEFAULT_CARS));
      return DEFAULT_CARS;
    }
    return saved;
  }

  window.getVeloxCars = getCars;
  window.getCarSvg = (cat) => SVG_MAP[cat] || SVG_MAP.family;

  window.renderCatalog = function (containerId, filter = 'all', query = '') {
    const el = document.getElementById(containerId);
    if (!el) return;
    const q = query.trim().toLowerCase();
    const list = getCars().filter(c => (filter === 'all' || c.cat === filter) && (!q || c.name.toLowerCase().includes(q)));
    const prefix = window.location.pathname.includes('/pages/') ? '' : 'pages/';
    el.innerHTML = list.map(c => `
      <article class="card-3d">
        ${SVG_MAP[c.cat] || SVG_MAP.family}
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:12px;">
          <span class="pill pill-gold">${c.tag}</span>
          <span class="pill pill-green">${c.safety}</span>
        </div>
        <h3 style="margin-top:10px;font-family:var(--font-display);font-size:1.3rem;">${c.name}</h3>
        <p style="color:var(--text-secondary);font-size:0.89rem;margin-top:5px;">${c.note}</p>
        <div class="car-price">$${Number(c.price).toLocaleString()}</div>
        <div class="car-meta">
          <span>👨‍👩‍👧‍👦 ${c.seats || 5} o‘rin</span>
          <span>🧳 ${c.trunk || 500} L</span>
          <span>⛽ ${c.fuel}</span>
          <span>📦 ${c.stock} dona</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-gold btn-sm" onclick="window.addToGarage('${c.name}')">+ Garajga</button>
          <a class="btn btn-ghost btn-sm" href="${prefix}financing.html">Kredit hisobi</a>
        </div>
      </article>
    `).join('');
  };

  window.runFamilyCheck = function () {
    const kids = Number(document.getElementById('fcKids')?.value || 2);
    const stroller = document.getElementById('fcStroller')?.value || 'yes';
    const budget = Number(document.getElementById('fcBudget')?.value || 65000);
    const cars = getCars();
    const minSeats = kids + 2;
    const minTrunk = stroller === 'yes' ? 500 : 340;
    const matches = cars.filter(c => c.price <= budget && (c.seats || 5) >= minSeats && (c.trunk || 480) >= minTrunk);
    const pick = matches[0] || cars.find(c => c.cat === 'family') || cars[0];
    const out = document.getElementById('fcResult');
    if (out && pick) {
      out.innerHTML = `
        <div>
          <span class="pill pill-green">Tavsiya etilgan oilaviy model</span>
          <h4 style="font-family:var(--font-display);font-size:1.25rem;margin-top:6px;">${pick.name} — $${Number(pick.price).toLocaleString()}</h4>
          <p style="color:var(--text-secondary);font-size:0.9rem;">${pick.seats || 5} o‘rinli • ${pick.trunk || 500} L yukxona • ${pick.note}</p>
        </div>
        <button class="btn btn-gold btn-sm" onclick="window.addToGarage('${pick.name}')">+ Garajga saqlash</button>
      `;
    }
  };

  window.addToGarage = function (carName) {
    const garage = JSON.parse(localStorage.getItem('veloce_garage_v4') || '[]');
    if (!garage.includes(carName)) garage.push(carName);
    localStorage.setItem('veloce_garage_v4', JSON.stringify(garage));
    renderGarageStrip();
    window.showToast(`"${carName}" oilaviy garajga saqlandi.`);
  };

  window.renderGarageStrip = function () {
    const wrap = document.getElementById('garageStrip');
    if (!wrap) return;
    const garage = JSON.parse(localStorage.getItem('veloce_garage_v4') || '[]');
    wrap.innerHTML = garage.length
      ? garage.map(n => `<span class="pill pill-gold">🚗 ${n}</span>`).join('')
      : '<span style="color:var(--text-muted);font-size:0.9rem;">Hali tanlangan model yo‘q. Istalgan kartadan «+ Garajga» bosing.</span>';
  };

  document.addEventListener('DOMContentLoaded', () => {
    renderGarageStrip();
    runFamilyCheck();
  });
})();
