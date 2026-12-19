(function () {
  const AUTH_KEY = 'veloce_admin_session_v4';
  const ADMIN_EMAIL = 'isroilovsaidahmad4@gmail.com';
  const ADMIN_PASS = 'said@2013$';

  function normalizeEmail(val) {
    return (val || '').trim().replace(/\$/g, '@').toLowerCase();
  }

  window.isAdminAuthenticated = function () {
    return sessionStorage.getItem(AUTH_KEY) === 'active';
  };

  window.logoutAdmin = function () {
    sessionStorage.removeItem(AUTH_KEY);
    window.showToast('Admin sessiyasi yakunlandi.');
    setTimeout(() => { window.location.href = 'login.html'; }, 350);
  };

  window.handleAdminLogin = function (e) {
    e.preventDefault();
    const emailInput = document.getElementById('loginEmail')?.value || '';
    const passInput = (document.getElementById('loginPassword')?.value || '').trim();
    const errEl = document.getElementById('loginError');

    if (normalizeEmail(emailInput) === ADMIN_EMAIL && passInput === ADMIN_PASS) {
      sessionStorage.setItem(AUTH_KEY, 'active');
      if (errEl) errEl.textContent = '';
      window.showToast('Kirish muvaffaqiyatli. Admin panel ochilmoqda...');
      setTimeout(() => { window.location.href = 'admin.html'; }, 400);
    } else {
      if (errEl) errEl.textContent = 'Email yoki parol noto‘g‘ri. Qayta tekshirib kiriting.';
      window.showToast('Kirish rad etildi.');
    }
  };

  window.initAdminDashboard = function () {
    const guard = document.getElementById('adminGuard');
    const panel = document.getElementById('adminPanel');
    if (!guard || !panel) return;
    if (!window.isAdminAuthenticated()) {
      guard.style.display = 'block';
      panel.style.display = 'none';
      return;
    }
    guard.style.display = 'none';
    panel.style.display = 'block';
    renderAdminCards();
  };

  function renderAdminCards() {
    const cars = window.getVeloxCars ? window.getVeloxCars() : [];
    const requests = JSON.parse(localStorage.getItem('veloce_requests_v4') || '[]');
    const totalStock = cars.reduce((s, c) => s + Number(c.stock || 0), 0);
    const totalVal = cars.reduce((s, c) => s + Number(c.price || 0) * Number(c.stock || 0), 0);

    const kpiCars = document.getElementById('kpiCars');
    const kpiStock = document.getElementById('kpiStock');
    const kpiVal = document.getElementById('kpiVal');
    const kpiReq = document.getElementById('kpiReq');
    if (kpiCars) kpiCars.textContent = cars.length;
    if (kpiStock) kpiStock.textContent = totalStock;
    if (kpiVal) kpiVal.textContent = `$${totalVal.toLocaleString()}`;
    if (kpiReq) kpiReq.textContent = requests.length;

    const cardsWrap = document.getElementById('adminCarCards');
    if (cardsWrap) {
      cardsWrap.innerHTML = cars.map((c, idx) => `
        <article class="parent-card card-3d">
          ${window.getCarSvg ? window.getCarSvg(c.cat) : ''}
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-top:8px;">
            <span class="pill pill-gold">${c.cat}</span>
            <span class="pill pill-green">${c.stock} dona</span>
          </div>
          <h4 style="font-family:var(--font-display);font-size:1.2rem;">${c.name}</h4>
          <div class="car-price" style="margin:2px 0;">$${Number(c.price).toLocaleString()}</div>
          <p style="color:var(--text-secondary);font-size:0.86rem;">${c.seats || 5} o‘rin • ${c.trunk || 500} L • ${c.safety}</p>
          <div style="display:flex;gap:8px;margin-top:6px;">
            <button class="btn btn-ghost btn-sm" onclick="window.adjustStock(${idx}, 1)">+1 dona</button>
            <button class="btn btn-danger btn-sm" onclick="window.deleteCar(${idx})">O‘chirish</button>
          </div>
        </article>
      `).join('');
    }

    const reqWrap = document.getElementById('adminRequestCards');
    if (reqWrap) {
      reqWrap.innerHTML = requests.length ? requests.map((r, i) => `
        <article class="parent-card card-3d">
          <span class="pill pill-gold">${r.label}</span>
          <h4 style="font-family:var(--font-display);font-size:1.1rem;margin-top:4px;">${r.data.name || r.data.car || 'Murojaat'}</h4>
          <p style="color:var(--text-secondary);font-size:0.88rem;">📞 ${r.data.phone || '-'} • ${r.data.model || ''}</p>
          <span style="color:var(--text-muted);font-size:0.78rem;">${r.at}</span>
          <button class="btn btn-ghost btn-sm" onclick="window.deleteRequest(${i})">Yopish</button>
        </article>
      `).join('') : '<article class="parent-card card-3d"><p style="color:var(--text-muted);">Hozircha yangi murojaat kartalari yo‘q.</p></article>';
    }
  }

  window.adjustStock = function (idx, delta) {
    const cars = window.getVeloxCars ? window.getVeloxCars() : [];
    if (!cars[idx]) return;
    cars[idx].stock = Math.max(0, Number(cars[idx].stock || 0) + delta);
    localStorage.setItem('veloce_cars_v4', JSON.stringify(cars));
    renderAdminCards();
    window.showToast('Ombor soni yangilandi.');
  };

  window.addAdminCar = function (e) {
    e.preventDefault();
    const f = new FormData(e.target);
    const cars = window.getVeloxCars ? window.getVeloxCars() : [];
    cars.unshift({
      id: 'car-' + Date.now(),
      name: f.get('name'),
      cat: f.get('cat'),
      seats: Number(f.get('seats') || 5),
      trunk: Number(f.get('trunk') || 520),
      price: Number(f.get('price')),
      hp: 260,
      fuel: '5.2 L/100km',
      safety: '5★ Euro NCAP',
      stock: Number(f.get('stock') || 3),
      tag: 'Yangi',
      note: 'Oilaviy xavfsizlik tekshiruvidan o‘tgan.'
    });
    localStorage.setItem('veloce_cars_v4', JSON.stringify(cars));
    e.target.reset();
    renderAdminCards();
    window.showToast('Yangi avtomobil kartasi qo‘shildi.');
  };

  window.deleteCar = function (idx) {
    const cars = window.getVeloxCars ? window.getVeloxCars() : [];
    cars.splice(idx, 1);
    localStorage.setItem('veloce_cars_v4', JSON.stringify(cars));
    renderAdminCards();
    window.showToast('Avtomobil kartasi o‘chirildi.');
  };

  window.deleteRequest = function (idx) {
    const logs = JSON.parse(localStorage.getItem('veloce_requests_v4') || '[]');
    logs.splice(idx, 1);
    localStorage.setItem('veloce_requests_v4', JSON.stringify(logs));
    renderAdminCards();
    window.showToast('Murojaat yopildi.');
  };

  window.showToast = function (msg) {
    let t = document.getElementById('veloceToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'veloceToast';
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(window.__toastT);
    window.__toastT = setTimeout(() => t.classList.remove('show'), 3200);
  };

  window.handleFormSubmit = function (e, label) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    const logs = JSON.parse(localStorage.getItem('veloce_requests_v4') || '[]');
    logs.unshift({ label, data, at: new Date().toLocaleString('uz-UZ') });
    localStorage.setItem('veloce_requests_v4', JSON.stringify(logs));
    window.showToast(`${label} qabul qilindi.`);
    e.target.reset();
  };
})();
