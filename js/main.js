/* =========================================================
   Shared layout + behaviour for every public page
   ========================================================= */
(() => {
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch {} },
  };

  /* ---------- Icons (Lucide, loaded from CDN) ---------- */
  const icon = (name, cls = "") => `<i data-lucide="${name}" class="${cls}" aria-hidden="true"></i>`;
  const paintIcons = (el = document) => { if (window.lucide) lucide.createIcons({ root: el, attrs: { "stroke-width": 1.75 } }); };
  const BRAND = {
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  };
  window.UI = { icon, paintIcons, BRAND, store };

  /* ---------- Site map (single source of truth for navigation) ---------- */
  const PAGES = [
    { href: "index.html",     label: "Home",    icon: "house",          chapter: "Prologue" },
    { href: "about.html",     label: "About",   icon: "flower-2",       chapter: "Chapter I" },
    { href: "education.html", label: "Journey", icon: "graduation-cap", chapter: "Chapter II" },
    { href: "projects.html",  label: "Works",   icon: "folder-open",    chapter: "Chapter III" },
    { href: "skills.html",    label: "Skills",  icon: "wand-sparkles",  chapter: "Chapter IV" },
    { href: "beyond.html",    label: "Beyond",  icon: "music",          chapter: "Chapter V" },
    { href: "contact.html",   label: "Contact", icon: "mail",           chapter: "Epilogue" },
  ];
  const file = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  const here = file.endsWith(".html") ? file : (file ? file + ".html" : "index.html"); // Vercel clean URLs
  const current = PAGES.findIndex(p => p.href === here);

  /* ---------- Theme + motion (theme.js already applied them before paint) ---------- */
  if (!("still" in root.dataset)) root.dataset.motion = store.get("motion") || root.dataset.motion;

  /* ---------- Header ---------- */
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `
    <a class="skip-link" href="#main">Skip to content</a>
    <nav class="container nav" aria-label="Main">
      <a class="brand" href="index.html" aria-label="Home"><span class="brand-mark">${icon("sparkle")}</span><span data-bind="name">Hamnii</span></a>
      <ul class="nav-links" id="nav-links">
        ${PAGES.map((p, i) => `<li><a href="${p.href}" ${i === current ? 'aria-current="page"' : ""}>${icon(p.icon)}${p.label}</a></li>`).join("")}
      </ul>
      <div class="nav-tools">
        <button class="icon-btn" id="motion-btn" type="button"></button>
        <button class="icon-btn" id="theme-btn" type="button"></button>
        <button class="icon-btn menu-btn" id="menu-btn" type="button" aria-controls="nav-links" aria-expanded="false" aria-label="Open menu"></button>
      </div>
    </nav>`;
  document.body.prepend(header);

  const aurora = document.createElement("div"); aurora.className = "aurora"; aurora.setAttribute("aria-hidden", "true");
  const canvas = document.createElement("canvas"); canvas.id = "sparkles"; canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(aurora, canvas);

  /* ---------- Chapter trail (replaces prev/next cards) ---------- */
  const trailSlot = document.querySelector("[data-pager]");
  if (trailSlot && current > -1) {
    const next = PAGES[current + 1];
    const pct = (current / (PAGES.length - 1)) * 100;
    trailSlot.className = "trail";
    trailSlot.innerHTML = `
      <p class="trail-title">Your place in the story</p>
      <div class="trail-track">
      <span class="trail-line" aria-hidden="true"><span class="trail-fill" data-fill="${pct}"></span></span>
      <ol class="trail-steps">
        ${PAGES.map((p, i) => `
          <li class="${i < current ? "done" : i === current ? "current" : ""}">
            <a href="${p.href}" ${i === current ? 'aria-current="step"' : ""} title="${p.chapter}: ${p.label}">
              <span class="node">${icon(p.icon)}</span><span class="lbl">${p.label}</span>
            </a>
          </li>`).join("")}
      </ol>
      </div>
      ${next ? `<a class="trail-next" href="${next.href}"><span>Turn the page</span><strong>${next.chapter} · ${next.label}</strong>${icon("arrow-right")}</a>`
             : `<a class="trail-next" href="index.html"><span>The end, for now</span><strong>Back to the beginning</strong>${icon("rotate-ccw")}</a>`}`;
    requestAnimationFrame(() => { const f = trailSlot.querySelector(".trail-fill"); f.style.width = f.dataset.fill + "%"; });
  }

  /* ---------- Footer (minimal: no menu) ---------- */
  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `
    <div class="container footer-inner">
      <p>© ${new Date().getFullYear()} <span data-bind="name">Hamnii</span>. Hand-built with HTML, CSS &amp; JavaScript.</p>
      <div class="socials">
        <a class="icon-btn" data-href="github" href="https://github.com/Limitverse" target="_blank" rel="noopener noreferrer" aria-label="GitHub">${BRAND.github}</a>
        <a class="icon-btn" data-href="linkedin" href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">${BRAND.linkedin}</a>
        <a class="icon-btn" data-href="email" href="contact.html" aria-label="Email">${icon("mail")}</a>
        <a class="icon-btn subtle" href="admin.html" aria-label="Admin sign in" title="Admin">${icon("lock")}</a>
      </div>
    </div>`;
  document.body.append(footer);

  const topBtn = document.createElement("button");
  topBtn.className = "icon-btn to-top"; topBtn.type = "button"; topBtn.setAttribute("aria-label", "Back to top"); topBtn.innerHTML = icon("arrow-up");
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
    themeBtn.innerHTML = icon(light ? "moon" : "sun"); paintIcons(themeBtn);
    themeBtn.setAttribute("aria-label", light ? "Switch to Twilight (dark) mode" : "Switch to Dawn (light) mode");
    themeBtn.title = themeBtn.getAttribute("aria-label");
  };
  themeBtn.onclick = () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    store.set("theme", root.dataset.theme); paintTheme();
    toast(root.dataset.theme === "light" ? "Dawn mode" : "Twilight mode");
  };

  /* ---------- Motion toggle ---------- */
  const motionBtn = document.getElementById("motion-btn");
  const paintMotion = () => {
    const on = root.dataset.motion !== "off";
    motionBtn.innerHTML = icon(on ? "sparkles" : "pause"); paintIcons(motionBtn);
    motionBtn.setAttribute("aria-label", on ? "Pause animations" : "Play animations");
    motionBtn.setAttribute("aria-pressed", String(!on));
    motionBtn.title = motionBtn.getAttribute("aria-label");
  };
  motionBtn.onclick = () => {
    root.dataset.motion = root.dataset.motion === "off" ? "on" : "off";
    store.set("motion", root.dataset.motion); paintMotion();
    toast(root.dataset.motion === "off" ? "Animations paused" : "Animations on");
  };

  /* ---------- Mobile menu ---------- */
  const menuBtn = document.getElementById("menu-btn");
  const links = document.getElementById("nav-links");
  const setMenu = (open) => {
    links.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuBtn.innerHTML = icon(open ? "x" : "menu"); paintIcons(menuBtn);
  };
  menuBtn.onclick = () => setMenu(!links.classList.contains("open"));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  paintIcons(); paintTheme(); paintMotion(); setMenu(false);

  /* ---------- Smooth page transitions ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href$='.html']");
    if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if ("still" in root.dataset) { e.preventDefault(); location.href = a.href + "?still"; return; }
    if (root.dataset.motion === "off") return;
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
        if (dist < 120 * devicePixelRatio && dist > 0) { d.x += dx / dist * 1.2; d.y += dy / dist * 1.2; }
        if (d.y < -10) { d.y = H + 10; d.x = Math.random() * W; }
        if (d.x < -10) d.x = W + 10; if (d.x > W + 10) d.x = -10;
        const a = .35 + Math.sin(d.t) * .35;
        ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = light ? `rgba(150,110,220,${a})` : `rgba(255,240,200,${a})`;
        ctx.shadowBlur = 8 * devicePixelRatio; ctx.shadowColor = light ? "rgba(180,140,255,.8)" : "rgba(232,200,114,.9)";
        ctx.fill();
      }
    } else if (root.dataset.motion === "off") ctx.clearRect(0, 0, W, H);
    requestAnimationFrame(tick);
  };
  tick();

  /* ---------- Reveal on scroll + count-up (re-run after dynamic content renders) ---------- */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: .12 });
  const countIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count, dur = root.dataset.motion === "off" ? 0 : 1400, t0 = performance.now();
      const step = now => { const p = dur ? Math.min(1, (now - t0) / dur) : 1; el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + (el.dataset.suffix || ""); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); countIO.unobserve(el);
    });
  }, { threshold: .5 });
  UI.observe = (scope = document) => {
    scope.querySelectorAll(".reveal:not(.in)").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });
    scope.querySelectorAll("[data-count]").forEach(el => countIO.observe(el));
  };
  UI.observe();
})();
