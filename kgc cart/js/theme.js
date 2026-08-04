/* ====================================================================
   KGC CART — Theme Switcher Engine (Light/Dark Mode)
   ==================================================================== */

const ThemeEngine = (function() {
  const STORAGE_KEY = 'kgc_theme';

  function getSavedTheme() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return saved;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
    localStorage.setItem(STORAGE_KEY, theme);
  }

  function toggle() {
    const current = document.documentElement.getAttribute('data-theme') || getSavedTheme();
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    return next;
  }

  const initialTheme = getSavedTheme();
  applyTheme(initialTheme);

  return {
    get: getSavedTheme,
    apply: applyTheme,
    toggle: toggle
  };
})();
