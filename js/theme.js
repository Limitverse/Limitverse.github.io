/* Runs in <head> before the page paints, so there's no flash of the wrong theme. */
(() => {
  const r = document.documentElement;
  // Dark mode only (owner's choice). Clear any theme saved by older versions.
  try { localStorage.removeItem("theme"); localStorage.removeItem("motion"); } catch {}
  r.dataset.theme = "dark";
  // Animations are always on, except for visitors whose device asks for reduced motion (accessibility).
  r.dataset.motion = matchMedia("(prefers-reduced-motion: reduce)").matches ? "off" : "on";
  // ?still in the URL = screenshot mode: no animations, everything visible (not saved)
  if (new URLSearchParams(location.search).has("still")) { r.dataset.motion = "off"; r.dataset.still = ""; }
})();
