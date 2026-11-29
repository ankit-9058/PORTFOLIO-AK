(function () {
  var saved = null;
  try { saved = localStorage.getItem('ak-theme'); } catch (e) { }
  var theme = saved === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  if (!window.matchMedia || !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-anim');
  }
})();
