/* =========================================================
   Page-specific interactions. Each block runs only if its
   elements exist on the current page.
   Security: data from outside (GitHub API) is inserted with
   textContent only — never innerHTML — so it can't inject code.
   ========================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  const GITHUB_USER = "Limitverse";

  /* ---------- Home: typed roles ---------- */
  const typed = $("#typed");
  if (typed) {
    const words = JSON.parse(typed.dataset.words);
    const out = el("span"); const caret = el("span", "caret");
    typed.append(out, caret);
    let w = 0, i = 0, del = false;
    const loop = () => {
      const word = words[w];
      if (document.documentElement.dataset.motion === "off") { out.textContent = word; return setTimeout(loop, 800); }
      out.textContent = word.slice(0, i);
      if (!del && i < word.length) i++;
      else if (!del) { del = true; return setTimeout(loop, 1600); }
      else if (i > 0) i--;
      else { del = false; w = (w + 1) % words.length; }
      setTimeout(loop, del ? 40 : 85);
    };
    loop();
  }

  /* ---------- About: flip cards (click, Enter or Space) ---------- */
  $$(".flip").forEach(card => {
    const flip = () => { card.classList.toggle("flipped"); card.setAttribute("aria-pressed", card.classList.contains("flipped")); };
    card.addEventListener("click", flip);
    card.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  });

  /* ---------- Education: accordion timeline ---------- */
  $$(".t-item").forEach(item => {
    const btn = $(".t-head", item);
    btn.addEventListener("click", () => {
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  });
  const expandAll = $("#expand-all");
  if (expandAll) expandAll.addEventListener("click", () => {
    const items = $$(".t-item"); const anyClosed = items.some(i => !i.classList.contains("open"));
    items.forEach(i => { i.classList.toggle("open", anyClosed); $(".t-head", i).setAttribute("aria-expanded", anyClosed); });
    expandAll.textContent = anyClosed ? "Collapse all" : "Expand all";
  });

  /* ---------- Works: projects (placeholders — replace with real ones) ---------- */
  const PROJECTS = [
    { id: "p1", title: "Project Title One", cat: "web", emoji: "🌐", year: "2024", role: "Full-stack developer", team: "Group of 4",
      summary: "Short one-line description of what this project does and who it helps.",
      detail: "Describe the problem, what you built, and the result. Mention one challenge you solved.",
      tools: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"] },
    { id: "p2", title: "Project Title Two", cat: "mobile", emoji: "📱", year: "2024", role: "UI designer & developer", team: "Solo",
      summary: "Short one-line description of a mobile app project.",
      detail: "Explain the app's main features and what you learned.",
      tools: ["Flutter", "Firebase"] },
    { id: "p3", title: "Project Title Three", cat: "design", emoji: "🎨", year: "2023", role: "UI/UX designer", team: "Group of 3",
      summary: "Short one-line description of a UI/UX or design project.",
      detail: "Show your design process: research, wireframes, prototype, testing.",
      tools: ["Figma", "Canva"] },
    { id: "p4", title: "Project Title Four", cat: "data", emoji: "📊", year: "2025", role: "Data analyst", team: "Group of 5",
      summary: "Short one-line description of a data / dashboard project.",
      detail: "What data, what insights, what tools.",
      tools: ["Power BI", "Excel", "SQL"] },
    { id: "p5", title: "Project Title Five", cat: "web", emoji: "🛒", year: "2023", role: "Front-end developer", team: "Group of 4",
      summary: "Short one-line description of another diploma project.",
      detail: "Key features and your contribution.",
      tools: ["Bootstrap", "JavaScript"] },
    { id: "p6", title: "Project Title Six", cat: "other", emoji: "🔧", year: "2022", role: "Developer", team: "Solo",
      summary: "Short one-line description — freelance or personal project.",
      detail: "Anything else worth showing: client work, hackathon, competition.",
      tools: ["Python"] },
  ];
  const grid = $("#project-grid");
  if (grid) {
    PROJECTS.forEach(p => {
      const card = el("button", "card hoverable project reveal in");
      card.type = "button"; card.dataset.cat = p.cat; card.dataset.id = p.id;
      card.setAttribute("aria-haspopup", "dialog");
      const thumb = el("div", "thumb", p.emoji); thumb.setAttribute("aria-hidden", "true");
      const body = el("div", "body");
      const meta = el("div", "muted", `${p.year} · ${p.team}`); meta.style.fontSize = ".82rem";
      body.append(meta, el("h3", null, p.title), el("p", "muted", p.summary));
      p.tools.slice(0, 3).forEach(t => body.append(el("span", "tag", t)));
      card.append(thumb, body);
      card.addEventListener("click", () => openProject(p, card));
      grid.append(card);
    });

    // filters
    $$(".chip").forEach(chip => chip.addEventListener("click", () => {
      $$(".chip").forEach(c => c.setAttribute("aria-pressed", c === chip));
      const f = chip.dataset.filter; let shown = 0;
      $$(".project", grid).forEach(card => {
        const show = f === "all" || card.dataset.cat === f;
        card.classList.toggle("hide", !show); card.classList.remove("appear");
        if (show) { void card.offsetWidth; card.classList.add("appear"); shown++; }
      });
      $("#filter-status").textContent = `Showing ${shown} project${shown === 1 ? "" : "s"}`;
    }));

    // modal
    const modal = $("#project-modal"); let lastFocus;
    const openProject = (p, from) => {
      lastFocus = from;
      $("#m-thumb").textContent = p.emoji;
      $("#m-title").textContent = p.title;
      $("#m-detail").textContent = p.detail;
      $("#m-year").textContent = p.year; $("#m-role").textContent = p.role; $("#m-team").textContent = p.team;
      const tools = $("#m-tools"); tools.replaceChildren(...p.tools.map(t => el("span", "tag", t)));
      modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
      $(".modal-close", modal).focus();
    };
    const close = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); lastFocus && lastFocus.focus(); };
    $$("[data-close]", modal).forEach(b => b.addEventListener("click", close));
    addEventListener("keydown", e => {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "Tab") { // keep focus inside dialog
        const f = $$("button, a[href]", modal); const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Works: live GitHub repositories (public API, no key needed) ---------- */
  const repoGrid = $("#repo-grid");
  if (repoGrid) {
    const status = $("#repo-status");
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`, { headers: { Accept: "application/vnd.github+json" } })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(repos => {
        repos = repos.filter(r => !r.fork);
        if (!repos.length) { status.textContent = "No public repositories yet — they'll appear here automatically once published."; return; }
        status.textContent = `Fetched live from GitHub · ${repos.length} repositories`;
        repos.forEach(r => {
          const a = el("a", "card hoverable reveal in");
          a.href = r.html_url; a.target = "_blank"; a.rel = "noopener noreferrer";
          const name = el("h3", null, r.name); name.style.fontSize = "1.3rem";
          const desc = el("p", "muted", r.description || "No description yet.");
          const meta = el("div", "muted", `${r.language || "—"} · ★ ${r.stargazers_count} · updated ${new Date(r.updated_at).toLocaleDateString()}`);
          meta.style.fontSize = ".82rem";
          a.append(name, desc, meta); repoGrid.append(a);
        });
      })
      .catch(() => { status.textContent = "Couldn't reach GitHub right now. Visit the profile directly instead."; });
  }

  /* ---------- Skills: animated bars ---------- */
  const bars = $$(".bar > i[data-level]");
  if (bars.length) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.style.width = e.target.dataset.level + "%"; io.unobserve(e.target); } }), { threshold: .4 });
    bars.forEach(b => io.observe(b));
  }
  $$(".cert").forEach(c => c.addEventListener("click", () => toast(`📜 ${c.dataset.name} — certificate image coming soon`)));

  /* ---------- Beyond: custom audio player (never autoplays) ---------- */
  const player = $("#player");
  if (player) {
    const audio = $("audio", player), btn = $(".play-btn", player), seek = $(".seek", player), vol = $(".vol", player), time = $(".time", player);
    const fmt = s => isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
    const paint = () => {
      const playing = !audio.paused;
      player.classList.toggle("playing", playing);
      btn.innerHTML = playing
        ? '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>'
        : '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
      btn.setAttribute("aria-label", playing ? "Pause song" : "Play song");
    };
    audio.addEventListener("error", () => { btn.disabled = true; seek.disabled = true; $("#player-note").hidden = false; });
    audio.addEventListener("loadedmetadata", () => { seek.max = audio.duration; time.textContent = `0:00 / ${fmt(audio.duration)}`; });
    audio.addEventListener("timeupdate", () => { seek.value = audio.currentTime; time.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`; });
    audio.addEventListener("play", paint); audio.addEventListener("pause", paint); audio.addEventListener("ended", paint);
    btn.addEventListener("click", () => audio.paused ? audio.play() : audio.pause());
    seek.addEventListener("input", () => (audio.currentTime = seek.value));
    vol.addEventListener("input", () => (audio.volume = vol.value));
    paint();
  }

  /* ---------- Contact: validation, counter, copy ---------- */
  const form = $("#contact-form");
  if (form) {
    const msg = $("#message"), count = $("#count"), MAX = 600;
    msg.addEventListener("input", () => (count.textContent = `${msg.value.length}/${MAX}`));
    const rules = {
      name: v => v.trim().length >= 2 || "Please tell me your name.",
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "That email doesn't look quite right.",
      subject: v => !!v || "Choose what this is about.",
      message: v => (v.trim().length >= 10 && v.length <= MAX) || "Write at least 10 characters.",
    };
    const check = input => {
      const res = rules[input.name](input.value), field = input.closest(".field");
      field.classList.toggle("invalid", res !== true);
      input.setAttribute("aria-invalid", res !== true);
      $(".err", field).textContent = res === true ? "" : res;
      return res === true;
    };
    $$("input, select, textarea", form).forEach(i => i.addEventListener("blur", () => check(i)));
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const inputs = $$("input:not([name=_gotcha]), select, textarea", form);
      const ok = inputs.map(check).every(Boolean);
      if (!ok) { inputs.find(i => i.getAttribute("aria-invalid") === "true").focus(); return; }
      if (form.elements._gotcha.value) return; // honeypot: bots fill hidden field
      const endpoint = form.dataset.endpoint;
      const btn = $("button[type=submit]", form); btn.disabled = true; btn.textContent = "Sending…";
      try {
        if (endpoint) {
          const r = await fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
          if (!r.ok) throw new Error();
          toast("✨ Message sent — thank you!");
        } else {
          await new Promise(r => setTimeout(r, 700));
          toast("✨ Message received (demo mode — form not connected yet)");
        }
        form.reset(); count.textContent = `0/${MAX}`;
      } catch { toast("Something went wrong. Please email me directly."); }
      btn.disabled = false; btn.textContent = "Send message ✦";
    });
  }
  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); toast("📋 Copied to clipboard"); }
    catch { toast(b.dataset.copy); }
  }));
})();
