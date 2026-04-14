const THEME_KEY = 'shatta_theme'

export type ThemeMode = 'dark' | 'light'

export function getTheme(): ThemeMode {
  const stored = localStorage.getItem(THEME_KEY) as ThemeMode | null
  if (stored === 'dark' || stored === 'light') return stored
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function setTheme(mode: ThemeMode) {
  localStorage.setItem(THEME_KEY, mode)
  document.documentElement.dataset.theme = mode
}

export function initTheme() {
  setTheme(getTheme())
}
