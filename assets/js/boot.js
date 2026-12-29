/**
 * Pre-paint boot script — Università di Verona.
 * Caricato in modo sincrono dentro <head> per evitare flash di tema o sidebar.
 */
(function () {
  try {
    var t = localStorage.getItem('lezioni-theme');
    if (t === 'dark' || t === 'light') {
      document.documentElement.setAttribute('data-theme', t);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      document.documentElement.setAttribute('data-theme', 'dark');
    }
    if (localStorage.getItem('lezioni-sidebar') === 'collapsed') {
      document.documentElement.setAttribute('data-sidebar', 'collapsed');
    }
  } catch (e) {}
})();
