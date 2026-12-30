// Adds the violin string that plays when someone points at a button or a menu link. The look is in site.css.
document.querySelectorAll('.btn, nav.main a').forEach(function (b) {
  b.insertAdjacentHTML('beforeend', '<svg class="str" viewBox="0 0 120 8" preserveAspectRatio="none" aria-hidden="true"><path d="M0 4C15-1 25-1 40 4S65 9 80 4 105-1 120 4"/></svg>');
});
