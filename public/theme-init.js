// Runs synchronously in <head> before first paint to avoid a flash of the wrong theme.
// Kept as an external file (not inline) so the CSP can stay `script-src 'self'`.
(function () {
  // Marks that JS runs, so JS-revealed UI (back-to-top) can start hidden without stranding no-JS visitors.
  document.documentElement.classList.add('js');
  // Second+ page in this tab: skip one-time entrance animations (e.g. the floating mode switch).
  try {
    if (sessionStorage.getItem('visited')) document.documentElement.setAttribute('data-nav', '');
    sessionStorage.setItem('visited', '1');
  } catch (e) {}
  try {
    var stored = localStorage.getItem('theme');
    var dark = stored ? stored === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
