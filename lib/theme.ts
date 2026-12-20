export const THEME_STORAGE_KEY = "portfolio-theme";

/**
 * Inlined in <head> so the right theme is applied before the first paint (no
 * flash of the dark theme for light-mode visitors). Kept tiny and dependency-free.
 */
export const THEME_INIT_SCRIPT = `(()=>{try{var m=['system','light','dark'],p='system';try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');if(m.indexOf(s)>-1)p=s}catch(e){}var t=p==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):p,r=document.documentElement;r.dataset.theme=t;r.dataset.themePreference=p;r.style.colorScheme=t}catch(e){}})();`;
