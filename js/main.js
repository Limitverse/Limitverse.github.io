/* =========================================================
   Shared behaviour for every page
   ========================================================= */
(() => {
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  /* ---------- Site map (single source of truth for navigation) ---------- */
  const PAGES = [
    { href: "index.html",     label: "Home",      icon: "✦" },
    { href: "about.html",     label: "About",     icon: "❀" },
    { href: "education.html", label: "Journey",   icon: "☾" },
    { href: "projects.html",  label: "Works",     icon: "✧" },
    { href: "skills.html",    label: "Skills",    icon: "❖" },
    { href: "beyond.html",    label: "Beyond",    icon: "♫" },
    { href: "contact.html",   label: "Contact",   icon: "✉" },
  ];
  const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const current = PAGES.findIndex(p => p.href === here);

  const ICON = {
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sparkOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>',
    sparkOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M3 3l18 18"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  };
  window.ICON = ICON;

  /* ---------- Theme + motion preferences (restored before paint) ---------- */
  const savedTheme = store.get("theme");
  if (savedTheme) root.dataset.theme = savedTheme;
  else if (matchMedia("(prefers-color-scheme: light)").matches) root.dataset.theme = "light";
  const reduceOS = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("still" in root.dataset)) root.dataset.motion = store.get("motion") || (reduceOS ? "off" : "on");

  /* ---------- Inject header ---------- */
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <nav class="container nav" aria-label="Main">
      <a class="brand" href="index.html" aria-label="Hamnii — home"><span class="brand-mark">✦</span>Hamnii</a>
      <ul class="nav-links" id="nav-links">
        ${PAGES.map((p, i) => `<li><a href="${p.href}" ${i === current ? 'aria-current="page"' : ""}><span aria-hidden="true">${p.icon}</span>${p.label}</a></li>`).join("")}
      </ul>
      <div class="nav-tools">
        <button class="icon-btn" id="motion-btn" type="button"></button>
        <button class="icon-btn" id="theme-btn" type="button"></button>
        <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-controls="nav-links" aria-expanded="false" aria-label="Open menu">${ICON.menu}</button>
      </div>
    </nav>`;
  document.body.prepend(header);

  /* background layers */
  const aurora = document.createElement("div"); aurora.className = "aurora"; aurora.setAttribute("aria-hidden", "true");
  const canvas = document.createElement("canvas"); canvas.id = "sparkles"; canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(aurora, canvas);

  /* ---------- Prev / next chapter pager ---------- */
  const pagerSlot = document.querySelector("[data-pager]");
  if (pagerSlot && current > -1) {
    const prev = PAGES[current - 1], next = PAGES[current + 1];
    pagerSlot.className = "pager";
    pagerSlot.innerHTML =
      (prev ? `<a class="card hoverable" href="${prev.href}"><small>← Previous chapter</small><strong>${prev.label}</strong></a>` : "<span></span>") +
      (next ? `<a class="card hoverable next" href="${next.href}"><small>Next chapter →</small><strong>${next.label}</strong></a>` : "");
  }

  /* ---------- Footer ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container footer-inner">
      <div>✦ Hamnii · Digital Portfolio © ${new Date().getFullYear()}</div>
      <nav class="footer-links" aria-label="Footer">${PAGES.map(p => `<a href="${p.href}">${p.label}</a>`).join("")}</nav>
    </div>`;
  document.body.append(footer);

  const topBtn = document.createElement("button");
  topBtn.className = "icon-btn to-top"; topBtn.type = "button"; topBtn.setAttribute("aria-label", "Back to top"); topBtn.innerHTML = ICON.up;
  topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });
  document.body.append(topBtn);
  addEventListener("scroll", () => topBtn.classList.toggle("show", scrollY > 500), { passive: true });

  /* ---------- Toast ---------- */
  const toastEl = document.createElement("div");
  toastEl.className = "toast"; toastEl.setAttribute("role", "status"); toastEl.setAttribute("aria-live", "polite");
  document.body.append(toastEl);
  let toastTimer;
  window.toast = (msg) => {
    toastEl.textContent = msg; toastEl.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  };

  /* ---------- Theme toggle ---------- */
  const themeBtn = document.getElementById("theme-btn");
  const paintTheme = () => {
    const light = root.dataset.theme === "light";
    themeBtn.innerHTML = light ? ICON.moon : ICON.sun;
    themeBtn.setAttribute("aria-label", light ? "Switch to Twilight (dark) mode" : "Switch to Dawn (light) mode");
    themeBtn.title = themeBtn.getAttribute("aria-label");
  };
  themeBtn.onclick = () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    store.set("theme", root.dataset.theme); paintTheme();
    toast(root.dataset.theme === "light" ? "☀ Dawn mode" : "☾ Twilight mode");
  };
  paintTheme();

  /* ---------- Motion toggle ---------- */
  const motionBtn = document.getElementById("motion-btn");
  const paintMotion = () => {
    const on = root.dataset.motion !== "off";
    motionBtn.innerHTML = on ? ICON.sparkOn : ICON.sparkOff;
    motionBtn.setAttribute("aria-label", on ? "Turn off animations" : "Turn on animations");
    motionBtn.setAttribute("aria-pressed", String(!on));
    motionBtn.title = motionBtn.getAttribute("aria-label");
  };
  motionBtn.onclick = () => {
    root.dataset.motion = root.dataset.motion === "off" ? "on" : "off";
    store.set("motion", root.dataset.motion); paintMotion();
    toast(root.dataset.motion === "off" ? "Animations paused" : "✦ Animations on");
  };
  paintMotion();

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menu-btn");
  const links = document.getElementById("nav-links");
  const setMenu = (open) => {
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.innerHTML = open ? ICON.close : ICON.menu;
  };
  menuBtn.onclick = () => setMenu(!links.classList.contains("open"));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Smooth page transitions ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href$='.html']");
    if (a && "still" in root.dataset) { e.preventDefault(); location.href = a.href + "?still"; return; }
    if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || root.dataset.motion === "off") return;
    e.preventDefault();
    document.body.classList.add("fade-out");
    setTimeout(() => (location.href = a.href), 220);
  });
  addEventListener("pageshow", () => document.body.classList.remove("fade-out"));

  /* ---------- Sparkle canvas ---------- */
  const ctx = canvas.getContext("2d");
  let W, H, dots = [], mouse = { x: -999, y: -999 };
  const resize = () => {
    W = canvas.width = innerWidth * devicePixelRatio; H = canvas.height = innerHeight * devicePixelRatio;
    canvas.style.width = innerWidth + "px"; canvas.style.height = innerHeight + "px";
    const count = Math.min(90, Math.floor(innerWidth / 16));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.6 + .4) * devicePixelRatio,
      vx: (Math.random() - .5) * .15, vy: -(Math.random() * .25 + .05), t: Math.random() * Math.PI * 2,
    }));
  };
  resize(); addEventListener("resize", resize);
  addEventListener("pointermove", e => { mouse.x = e.clientX * devicePixelRatio; mouse.y = e.clientY * devicePixelRatio; }, { passive: true });
  const tick = () => {
    if (root.dataset.motion !== "off" && !document.hidden) {
      ctx.clearRect(0, 0, W, H);
      const light = root.dataset.theme === "light";
      for (const d of dots) {
        d.t += .03; d.x += d.vx; d.y += d.vy;
        const dx = d.x - mouse.x, dy = d.y - mouse.y, dist = Math.hypot(dx, dy);
        if (dist < 120 * devicePixelRatio) { d.x += dx / dist * 1.2; d.y += dy / dist * 1.2; }
        if (d.y < -10) { d.y = H + 10; d.x = Math.random() * W; }
        if (d.x < -10) d.x = W + 10; if (d.x > W + 10) d.x = -10;
        const a = .35 + Math.sin(d.t) * .35;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = light ? `rgba(150,110,220,${a})` : `rgba(255,240,200,${a})`;
        ctx.shadowBlur = 8 * devicePixelRatio; ctx.shadowColor = light ? "rgba(180,140,255,.8)" : "rgba(232,200,114,.9)";
        ctx.fill();
      }
    }
    requestAnimationFrame(tick);
  };
  tick();

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: .12 });
  document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });

  /* ---------- Count-up numbers ---------- */
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, dur = root.dataset.motion === "off" ? 0 : 1400, t0 = performance.now();
      const step = now => { const p = dur ? Math.min(1, (now - t0) / dur) : 1; el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (el.dataset.suffix || ""); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); countIO.unobserve(el);
    });
  }, { threshold: .5 });
  document.querySelectorAll("[data-count]").forEach(el => countIO.observe(el));
})();
