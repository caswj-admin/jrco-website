(function () {
  var t = document.querySelector('.nav-toggle'), n = document.getElementById('site-nav');
  function set(open) {
    n.classList.toggle('open', open);
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
    t.firstChild.data = open ? 'Close' : 'Menu'; // only the word, so the button keeps its string
  }
  if (t && n) {
    t.addEventListener('click', function () { set(!n.classList.contains('open')); });
    n.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && n.classList.contains('open')) { set(false); t.focus(); }
    });
  }

  // Header hides while scrolling down and returns as soon as you scroll up.
  var h = document.querySelector('header.site');
  if (!h) return;
  var last = window.pageYOffset, ticking = false;
  function update() {
    var y = window.pageYOffset, menuOpen = n && n.classList.contains('open');
    if (y < 80 || menuOpen || h.contains(document.activeElement)) {
      h.classList.remove('is-hidden');
    } else if (y > last + 6) {
      h.classList.add('is-hidden');
    } else if (y < last - 6) {
      h.classList.remove('is-hidden');
    }
    h.classList.toggle('is-stuck', y > 0);
    if (Math.abs(y - last) > 6) last = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  h.addEventListener('focusin', function () { h.classList.remove('is-hidden'); });
  update();
})();
