(function () {
  var t = document.querySelector('.nav-toggle'), n = document.getElementById('site-nav');
  if (!t || !n) return;
  function set(open) {
    n.classList.toggle('open', open);
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
    t.textContent = open ? 'Close' : 'Menu';
  }
  t.addEventListener('click', function () { set(!n.classList.contains('open')); });
  n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && n.classList.contains('open')) { set(false); t.focus(); }
  });
})();
