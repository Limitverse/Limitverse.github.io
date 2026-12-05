/* =========================================================
   Renders content into each page, then wires up interactions.
   Security: all data is inserted with textContent / setAttribute,
   never innerHTML, and links are limited to http(s) URLs.
   ========================================================= */
(async () => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null && text !== "") n.textContent = text; return n; };
  const ico = (name) => { const i = document.createElement("i"); i.setAttribute("data-lucide", name || "sparkles"); i.setAttribute("aria-hidden", "true"); return i; };
  // Only https links, or files shipped with the site under assets/ (no "..", no other schemes)
  const safeUrl = (u) => (typeof u === "string" && (/^https:\/\//i.test(u.trim()) || /^assets\/[\w\-\/]+\.[a-z0-9]+$/i.test(u.trim())) ? u.trim() : "");
  const motionOff = () => document.documentElement.dataset.motion === "off";

  document.body.classList.add("loading");
  setTimeout(() => document.body.classList.remove("loading"), 4000); // failsafe: never leave the page blank
  const C = await Data.load();
  const P = C.profile || {};
  window.CONTENT = C;

  // Short form for the header and tab titles: "Irfan Afham Bin Zanodin" -> "Irfan Afham"
  P.short_name = P.short_name || (P.name || "").replace(/\s+(bin|binti|bt|b)\.?\s.*$/i, "").trim();

  /* ---------- Generic bindings: <x data-bind="field"> ---------- */
  $$("[data-bind]").forEach(n => { const v = P[n.dataset.bind]; if (v) n.textContent = v; });
  const gh = P.github_user || PORTFOLIO_CONFIG.githubUser;
  $$('[data-href="github"]').forEach(a => (a.href = `https://github.com/${encodeURIComponent(gh)}`));
  $$('[data-href="linkedin"]').forEach(a => { const u = safeUrl(P.linkedin_url); if (u) a.href = u; else a.hidden = true; });
  if (P.short_name) document.title = document.title.replace(/Irfan Afham|Hamnii/g, P.short_name);

  /* ---------- Modal (shared) ---------- */
  const modal = el("div", "modal"); modal.setAttribute("aria-hidden", "true");
  modal.innerHTML = `<div class="modal-backdrop" data-close></div>
    <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="icon-btn modal-close" type="button" data-close aria-label="Close"><i data-lucide="x" aria-hidden="true"></i></button>
      <div class="modal-body"></div></div>`;
  document.body.append(modal);
  let lastFocus;
  const openModal = (content, from) => {
    lastFocus = from; $(".modal-body", modal).replaceChildren(...content);
    UI.paintIcons(modal); modal.classList.add("open"); modal.setAttribute("aria-hidden", "false"); $(".modal-close", modal).focus();
  };
  const closeModal = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); lastFocus && lastFocus.focus(); };
  $$("[data-close]", modal).forEach(b => b.addEventListener("click", closeModal));
  addEventListener("keydown", e => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "Tab") {
      const f = $$("button, a[href], audio", modal); const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  const media = (url, alt, iconName, cls = "thumb") => {
    const box = el("div", cls); const u = safeUrl(url);
    if (u) { const img = el("img"); img.src = u; img.alt = alt || ""; img.loading = "lazy"; box.append(img); }
    else box.append(ico(iconName));
    return box;
  };

  /* ---------- Home ---------- */
  const typed = $("#typed");
  if (typed) {
    const words = (P.roles && P.roles.length ? P.roles : ["Student"]);
    const out = el("span"); const caret = el("span", "caret"); typed.append(out, caret);
    let w = 0, i = 0, del = false;
    const loop = () => {
      const word = words[w];
      if (motionOff()) { out.textContent = word; return setTimeout(loop, 800); }
      out.textContent = word.slice(0, i);
      if (!del && i < word.length) i++;
      else if (!del) { del = true; return setTimeout(loop, 1600); }
      else if (i > 0) i--;
      else { del = false; w = (w + 1) % words.length; }
      setTimeout(loop, del ? 40 : 85);
    };
    loop();
  }
  const portrait = $("#portrait");
  if (portrait) {
    const u = safeUrl(P.photo_url);
    if (u) { const img = el("img"); img.src = u; img.alt = `Portrait of ${P.name}`; portrait.replaceChildren(img); }
  }
  const stats = $("#stats");
  if (stats) {
    const tools = (C.skills || []).length;
    [[C.projects.length, "Projects built"], [C.certificates.length, "Certificates"], [tools, "Skills & tools"], [C.education.length, "Learning milestones"]]
      .forEach(([n, label]) => { const s = el("div", "stat"); const num = el("div", "n", "0"); num.dataset.count = n; s.append(num, el("span", "muted", label)); stats.append(s); });
  }

  /* ---------- About ---------- */
  const aboutPhoto = $("#about-photo");
  if (aboutPhoto) {
    const u = safeUrl(P.photo_url);
    if (u) { const img = el("img"); img.src = u; img.alt = `Portrait of ${P.name}`; aboutPhoto.replaceChildren(img); }
  }
  const facts = $("#facts");
  if (facts) {
    [["map-pin", P.location], ["graduation-cap", P.programme], ["languages", P.languages], ["briefcase", P.availability]]
      .filter(([, v]) => v).forEach(([i, v]) => { const li = el("li"); li.append(ico(i), el("span", null, v)); facts.append(li); });
  }
  const resume = $("#resume-btn");
  if (resume) {
    const u = safeUrl(P.resume_url);
    if (u) { resume.href = u; resume.target = "_blank"; resume.rel = "noopener"; }
    else { resume.removeAttribute("href"); resume.classList.add("disabled"); resume.setAttribute("aria-disabled", "true"); resume.lastChild.textContent = " Résumé coming soon"; }
  }
  const qualities = $("#qualities");
  if (qualities) C.qualities.forEach(q => {
    const card = el("div", "flip reveal"); card.tabIndex = 0; card.setAttribute("role", "button"); card.setAttribute("aria-pressed", "false");
    card.setAttribute("aria-label", `${q.title}: reveal example`);
    const inner = el("div", "flip-inner");
    const front = el("div", "flip-face front"); const ic = el("div", "q-icon"); ic.append(ico(q.icon));
    front.append(ic, el("h3", null, q.title), el("span", "hint", "Tap to reveal"));
    const back = el("div", "flip-face back"); back.append(el("p", null, q.example));
    inner.append(front, back); card.append(inner); qualities.append(card);
    const flip = () => { card.classList.toggle("flipped"); card.setAttribute("aria-pressed", card.classList.contains("flipped")); };
    card.addEventListener("click", flip);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });

  /* ---------- Education ---------- */
  const timeline = $("#timeline");
  if (timeline) {
    C.education.forEach((e, idx) => {
      const item = el("article", "t-item card reveal" + (idx === 0 ? " open" : ""));
      const head = el("button", "t-head"); head.type = "button"; head.setAttribute("aria-expanded", idx === 0);
      const txt = el("div"); txt.append(el("div", "when", e.period), el("h3", null, e.title), el("div", "muted", e.institution));
      const chev = el("span", "chev"); chev.append(ico("chevron-down")); head.append(txt, chev);
      const body = el("div", "t-body"); const wrap = el("div");
      (e.tags || []).forEach(t => wrap.append(el("span", "tag", t)));
      if (e.points && e.points.length) { const ul = el("ul"); e.points.forEach(p => ul.append(el("li", null, p))); wrap.append(ul); }
      body.append(wrap); item.append(head, body); timeline.append(item);
      head.addEventListener("click", () => head.setAttribute("aria-expanded", item.classList.toggle("open")));
    });
    const all = $("#expand-all");
    all && all.addEventListener("click", () => {
      const items = $$(".t-item"); const open = items.some(i => !i.classList.contains("open"));
      items.forEach(i => { i.classList.toggle("open", open); $(".t-head", i).setAttribute("aria-expanded", open); });
      all.lastChild.textContent = open ? " Collapse all" : " Expand all";
    });
  }

  /* ---------- Works ---------- */
  const grid = $("#project-grid");
  if (grid) {
    const LABEL = { web: "Web", mobile: "Mobile", design: "UI/UX Design", data: "Data", other: "Other" };
    C.projects.forEach(p => {
      const card = el("button", "card hoverable project reveal"); card.type = "button"; card.dataset.cat = p.category;
      card.setAttribute("aria-haspopup", "dialog");
      const body = el("div", "body");
      body.append(el("div", "meta", `${LABEL[p.category] || "Other"} · ${p.year}`), el("h3", null, p.title), el("p", "muted", p.summary));
      const tags = el("div"); (p.tools || []).slice(0, 3).forEach(t => tags.append(el("span", "tag", t))); body.append(tags);
      card.append(media(p.image_url, p.title, p.icon), body); grid.append(card);
      card.addEventListener("click", () => {
        const dl = el("dl"); [["Year", p.year], ["Role", p.role], ["Team", p.team]].forEach(([k, v]) => { if (v) dl.append(el("dt", null, k), el("dd", null, v)); });
        const tools = el("div"); (p.tools || []).forEach(t => tools.append(el("span", "tag", t)));
        const parts = [media(p.image_url, p.title, p.icon), Object.assign(el("h2", null, p.title), { id: "modal-title" }), el("p", null, p.detail), dl, tools];
        const link = safeUrl(p.link_url);
        if (link) { const a = el("a", "btn btn-primary mt"); a.href = link; a.target = "_blank"; a.rel = "noopener noreferrer"; a.append(ico("external-link"), document.createTextNode(" View project")); parts.push(a); }
        openModal(parts, card);
      });
    });
    const status = $("#filter-status");
    const setCount = n => (status.textContent = `Showing ${n} project${n === 1 ? "" : "s"}`);
    setCount(C.projects.length);
    $$(".chip").forEach(chip => chip.addEventListener("click", () => {
      $$(".chip").forEach(c => c.setAttribute("aria-pressed", c === chip));
      const f = chip.dataset.filter; let shown = 0;
      $$(".project", grid).forEach(card => {
        const show = f === "all" || card.dataset.cat === f;
        card.classList.toggle("hide", !show); card.classList.remove("appear");
        if (show) { void card.offsetWidth; card.classList.add("appear"); shown++; }
      });
      setCount(shown);
    }));
  }
  const repoGrid = $("#repo-grid");
  if (repoGrid) {
    const status = $("#repo-status");
    $("#gh-profile").href = `https://github.com/${encodeURIComponent(gh)}`;
    fetch(`https://api.github.com/users/${encodeURIComponent(gh)}/repos?sort=updated&per_page=6`, { headers: { Accept: "application/vnd.github+json" } })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(repos => {
        repos = repos.filter(r => !r.fork);
        if (!repos.length) { status.textContent = "No public repositories yet. They'll appear here automatically."; return; }
        status.textContent = `Fetched live from GitHub · ${repos.length} repositor${repos.length === 1 ? "y" : "ies"}`;
        repos.forEach(r => {
          const a = el("a", "card hoverable repo reveal"); a.href = r.html_url; a.target = "_blank"; a.rel = "noopener noreferrer";
          const top = el("div", "repo-top"); top.append(ico("book-marked"), el("h3", null, r.name));
          a.append(top, el("p", "muted", r.description || "No description yet."), el("div", "meta", `${r.language || "—"} · ${r.stargazers_count} stars · updated ${new Date(r.updated_at).toLocaleDateString()}`));
          repoGrid.append(a);
        });
        UI.paintIcons(repoGrid); UI.observe(repoGrid);
      })
      .catch(() => { status.textContent = "Couldn't reach GitHub right now. Visit the profile directly instead."; });
  }

  /* ---------- Skills ---------- */
  const fillSkills = (id, grp) => {
    const box = $(id); if (!box) return;
    C.skills.filter(s => s.grp === grp).forEach(s => {
      const lvl = Math.max(0, Math.min(100, +s.level || 0));
      const word = lvl >= 70 ? "Confident" : lvl >= 40 ? "Comfortable" : "Learning";
      const row = el("div", "skill"); const top = el("div", "skill-top"); top.append(el("span", null, s.name), el("span", null, word));
      const bar = el("div", "bar"); bar.setAttribute("role", "meter"); bar.setAttribute("aria-valuenow", lvl); bar.setAttribute("aria-valuemin", 0); bar.setAttribute("aria-valuemax", 100); bar.setAttribute("aria-label", s.name);
      const fill = el("i"); fill.dataset.level = lvl; bar.append(fill); row.append(top, bar); box.append(row);
    });
  };
  fillSkills("#skills-technical", "technical"); fillSkills("#skills-design", "design");
  const tools = $("#tools"); if (tools) C.skills.filter(s => s.grp === "tool").forEach(s => tools.append(el("span", "tag", s.name)));
  const bars = $$(".bar > i[data-level]");
  if (bars.length) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.level + "%"; io.unobserve(e.target); } }), { threshold: .4 });
    bars.forEach(b => io.observe(b));
  }
  const CERT_GROUPS = [
    ["certification", "Certifications", "badge-check"],
    ["award", "Honours & awards", "trophy"],
    ["competition", "Competitions", "swords"],
  ];
  const certs = $("#certs");
  if (certs) CERT_GROUPS.forEach(([key, label, icon]) => {
    const items = C.certificates.filter(c => (c.category || "certification") === key);
    if (!items.length) return;
    const head = el("h3", "h-ico cert-group reveal"); head.append(ico(icon), document.createTextNode(" " + label));
    const grid = el("div", "grid grid-3");
    certs.append(head, grid);
    items.forEach(c => {
      const card = el("button", "card hoverable cert reveal"); card.type = "button"; card.setAttribute("aria-haspopup", "dialog");
      const seal = el("div", "seal"); seal.append(ico(c.icon));
      card.append(seal, el("h3", null, c.title), el("p", "muted", [c.issuer, c.year].filter(Boolean).join(" · ")));
      grid.append(card);
      card.addEventListener("click", () => {
        const u = safeUrl(c.image_url);
        const view = u ? media(u, c.title, c.icon, "cert-view") : el("p", "muted", "The certificate image hasn't been uploaded yet.");
        const body = [Object.assign(el("h2", null, c.title), { id: "modal-title" }), el("p", "muted", [c.issuer, c.year].filter(Boolean).join(" · "))];
        if (c.description) body.push(el("p", null, c.description));
        body.push(view);
        openModal(body, card);
      });
    });
  });

  /* ---------- Beyond ---------- */
  const player = $("#player");
  if (player) {
    const audio = $("audio", player), btn = $(".play-btn", player), seek = $(".seek", player), vol = $(".vol", player), time = $(".time", player);
    const src = safeUrl(P.song_url) || "assets/audio/song.mp3";
    audio.src = src;
    const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
    const paint = () => {
      const playing = !audio.paused; player.classList.toggle("playing", playing);
      btn.replaceChildren(ico(playing ? "pause" : "play")); UI.paintIcons(btn);
      btn.setAttribute("aria-label", playing ? "Pause song" : "Play song");
    };
    audio.addEventListener("error", () => { btn.disabled = true; seek.disabled = true; $("#player-note").hidden = false; });
    audio.addEventListener("loadedmetadata", () => { seek.max = audio.duration; time.textContent = `0:00 / ${fmt(audio.duration)}`; });
    audio.addEventListener("timeupdate", () => { seek.value = audio.currentTime; time.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`; });
    ["play", "pause", "ended"].forEach(ev => audio.addEventListener(ev, paint));
    btn.addEventListener("click", () => (audio.paused ? audio.play() : audio.pause()));
    seek.addEventListener("input", () => (audio.currentTime = seek.value));
    vol.addEventListener("input", () => (audio.volume = vol.value));
    paint();
  }
  const hobbies = $("#hobbies");
  if (hobbies) C.hobbies.forEach(h => {
    const c = el("div", "card hoverable reveal"); const i = el("div", "icon"); i.append(ico(h.icon));
    c.append(i, el("h3", null, h.title), el("p", "muted", h.description)); hobbies.append(c);
  });
  const gallery = $("#gallery");
  if (gallery) C.gallery.forEach(g => {
    const f = el("figure", "reveal"); const u = safeUrl(g.image_url);
    if (u) { const img = el("img"); img.src = u; img.alt = g.caption || ""; img.loading = "lazy"; f.append(img); if (g.caption) f.append(el("figcaption", "cap", g.caption)); }
    else { const ph = el("div", "ph"); ph.append(ico("image"), el("span", null, g.caption || "Photo")); f.append(ph); }
    gallery.append(f);
  });

  /* ---------- Contact ---------- */
  const list = $("#contact-list");
  if (list) {
    const item = (iconNode, label, valueNode, copy) => {
      const row = el("div", "contact-item"); const i = el("div", "icon"); i.append(iconNode);
      const t = el("div"); t.append(el("small", null, label), valueNode); row.append(i, t);
      if (copy) { const b = el("button", "btn btn-ghost copy-btn", "Copy"); b.type = "button"; b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(copy); toast("Copied to clipboard"); } catch { toast(copy); } }); row.append(b); }
      list.append(row);
    };
    const link = (href, text) => { const a = el("a", null, text); a.href = href; a.target = "_blank"; a.rel = "noopener noreferrer"; return a; };
    const brand = (svg) => { const s = el("span", "brand-ico"); s.innerHTML = svg; return s; }; // static trusted SVG
    if (P.email) item(ico("mail"), "Email", el("span", null, P.email), P.email);
    if (safeUrl(P.linkedin_url)) item(brand(UI.BRAND.linkedin), "LinkedIn", link(safeUrl(P.linkedin_url), safeUrl(P.linkedin_url).replace(/^https:\/\/(www\.)?/, "")));
    item(brand(UI.BRAND.github), "GitHub", link(`https://github.com/${encodeURIComponent(gh)}`, `github.com/${gh}`));
    if (P.location) item(ico("map-pin"), "Location", el("span", null, P.location));
    if (P.availability) item(ico("calendar-check"), "Availability", el("span", null, P.availability));
  }
  const form = $("#contact-form");
  if (form) {
    const msg = $("#message"), count = $("#count"), MAX = 600;
    msg.addEventListener("input", () => (count.textContent = `${msg.value.length}/${MAX}`));
    const rules = {
      name: v => (v.trim().length >= 2 && v.length <= 80) || "Please tell me your name.",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 120 || "That email doesn't look quite right.",
      subject: v => !!v || "Choose what this is about.",
      message: v => (v.trim().length >= 10 && v.length <= MAX) || "Write at least 10 characters.",
    };
    const check = input => {
      const res = rules[input.name](input.value), field = input.closest(".field");
      field.classList.toggle("invalid", res !== true); input.setAttribute("aria-invalid", res !== true);
      $(".err", field).textContent = res === true ? "" : res; return res === true;
    };
    const inputs = $$("input:not(.hp), select, textarea", form);
    inputs.forEach(i => i.addEventListener("blur", () => check(i)));
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!inputs.map(check).every(Boolean)) { inputs.find(i => i.getAttribute("aria-invalid") === "true").focus(); return; }
      if (form.elements._gotcha.value) return; // honeypot: only bots fill this hidden field
      const btn = $("button[type=submit]", form); btn.disabled = true; const label = btn.lastChild.textContent; btn.lastChild.textContent = " Sending…";
      try {
        const r = await Data.sendMessage({ name: form.elements["name"].value.trim(), email: form.elements["email"].value.trim(), subject: form.elements["subject"].value, message: form.elements["message"].value.trim() });
        toast(r.demo ? "Message received (preview mode: database not connected yet)" : "Message sent. Thank you!");
        form.reset(); count.textContent = `0/${MAX}`;
      } catch { toast("Something went wrong. Please email me directly."); }
      btn.disabled = false; btn.lastChild.textContent = label;
    });
  }

  /* ---------- Finish ---------- */
  UI.paintIcons(); UI.observe();
  document.body.classList.remove("loading");
})();
