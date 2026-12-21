/*
 * The site has one, light version. THEME_BOOT runs in <head> before the first paint:
 * it marks that scripts run and whether the visitor asks for reduced motion.
 */
export type Theme = "light" | "dark";

// Browser bar colour for each version (matches the page background).
export const THEME_COLORS: Record<Theme, string> = { light: "#F5FAF8", dark: "#03151A" };

export const THEME_BOOT = `document.documentElement.dataset.js = "";
if (matchMedia("(prefers-reduced-motion: reduce)").matches) document.documentElement.dataset.calm = "";`;
