/* Runs in <head> before the page paints, so there's no flash of the wrong theme. */
(() => {
  const r = document.documentElement;
  let t = null, m = null;
  try { t = localStorage.getItem("theme"); m = localStorage.getItem("motion"); } catch {}
  r.dataset.theme = t || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  r.dataset.motion = m || (matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on");
  // ?still in the URL = screenshot mode: no animations, everything visible (not saved)
  if (new URLSearchParams(location.search).has("still")) { r.dataset.motion = "off"; r.dataset.still = ""; }
})();
