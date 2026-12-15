(function () {
  document.querySelectorAll('.bio-open').forEach(function (b) {
    var d = document.getElementById(b.dataset.dialog);
    if (!d || !d.showModal) return;
    b.addEventListener('click', function () { d.showModal(); d.scrollTop = 0; });
    d.querySelectorAll('.biodlg-x, .biodlg-close').forEach(function (c) {
      c.addEventListener('click', function () { d.close(); });
    });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    d.addEventListener('close', function () { b.focus(); });
  });
})();
