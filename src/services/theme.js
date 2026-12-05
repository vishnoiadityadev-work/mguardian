const THEME_KEY = 'mg_theme';

/**
 * Resolves stored user theme preference, defaulting to Obsidian Dark Mode
 * matching the Vertex architectural aesthetic.
 */
export function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark';
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    return saved === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export function applyTheme(theme) {
  if (typeof document === 'undefined') return theme;
  const resolved = theme === 'light' ? 'light' : 'dark';
  const root = document.documentElement;
  root.classList.toggle('light', resolved === 'light');
  root.classList.toggle('dark', resolved === 'dark');
  root.style.colorScheme = resolved;
  return resolved;
}

export function initTheme() {
  return applyTheme(getInitialTheme());
}

export function setTheme(theme) {
  const resolved = applyTheme(theme);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(THEME_KEY, resolved);
    } catch {
      // Ignore storage access errors.
    }
  }
  return resolved;
}
