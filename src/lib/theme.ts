import { siteConfig } from "@/config/site";

export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "theme";

/**
 * Runs in <head> before the first paint so visitors who use dark mode never see
 * a flash of the light theme. Kept as a string because it must not wait for
 * React to load.
 */
export const themeInitScript = `(function(){var d=${JSON.stringify(
  siteConfig.defaultTheme,
)},t=null;try{t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY,
)})}catch(e){}if(t!=="light"&&t!=="dark")t=d==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):d;document.documentElement.classList.toggle("dark",t==="dark")})()`;
