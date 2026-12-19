(function () {
  const KEY = 'veloce_theme_v4';
  const saved = localStorage.getItem(KEY) || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
  window.toggleTheme = function () {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(KEY, next);
    updateButtons();
  };
  function updateButtons() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    document.querySelectorAll('[data-theme-btn]').forEach(b => {
      b.textContent = isLight ? '🌙 Tungi rejim' : '☀️ Kunduzgi rejim';
    });
  }
  document.addEventListener('DOMContentLoaded', updateButtons);
})();
