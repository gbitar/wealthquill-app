/* Runs before first paint so the static loading screen already has the device's palette (src/palette.ts owns the key and the slugs;
   tests/native-appearance.test.ts keeps them in step) and the device's light or dark mode. Reads only; a failure leaves Iris. */
(function () {
  var root = document.documentElement;
  try { root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) { /* light */ }
  root.dataset.palette = 'iris';
  try {
    var palette = window.localStorage.getItem('wealthquill.appearance.palette.v1');
    if (['claret', 'midnight', 'evergreen', 'graphite', 'iris', 'roast'].indexOf(palette) !== -1) root.dataset.palette = palette;
  } catch (e) { /* Iris */ }
}());
