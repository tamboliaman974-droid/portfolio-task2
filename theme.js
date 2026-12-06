// Light / dark theme toggle.
// - Remembers the visitor's choice in localStorage.
// - Falls back to the system setting (prefers-color-scheme) until they choose.
// - The button uses aria-pressed so screen readers announce "Dark mode, toggle button, pressed".

(function () {
  var root = document.documentElement;
  var KEY = 'theme';

  function readSaved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* storage blocked: ignore */ }
  }

  // Apply the saved theme immediately to avoid a flash of the wrong theme.
  var saved = readSaved();
  if (saved === 'light' || saved === 'dark') {
    root.setAttribute('data-theme', saved);
  }

  function isDark() {
    var set = root.getAttribute('data-theme');
    if (set) return set === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('theme-toggle');
    if (!button) return;

    function sync() { button.setAttribute('aria-pressed', String(isDark())); }
    sync();

    button.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      save(next);
      sync();
    });
  });
})();
