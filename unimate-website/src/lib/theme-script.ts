/**
 * Inline script that runs before React hydrates and forces dark theme
 * so CSS variables resolve before paint.
 */
export const themeScript = `document.documentElement.setAttribute('data-theme','dark');`
