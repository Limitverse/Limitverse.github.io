/* =========================================================
   Admin panel: sign in + CRUD for every content table.
   Security is enforced by Supabase Row Level Security
   (supabase/schema.sql), not by this page: even if someone
   edits this script, the database refuses writes from
   anyone who isn't listed in public.admins.
   ========================================================= */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null && text !== "") n.textContent = text; return n; };
  const ico = (name) => { const i = document.createElement("i"); i.setAttribute("data-lucide", name || "sparkles"); i.setAttribute("aria-hidden", "true"); return i; };
  const paint = (root = document) => window.lucide && lucide.createIcons({ root, attrs: { "stroke-width": 1.75 } });
  const btn = (cls, iconName, text, title) => { const b = el("button", cls); b.type = "button"; if (iconName) b.append(ico(iconName)); if (text) b.append(document.createTextNode(" " + text)); if (title) { b.title = title; b.setAttribute("aria-label", title); } return b; };
  let toastT; const toast = (m) => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 3000); };

  const cfg = window.PORTFOLIO_CONFIG || {};
  if (!cfg.supabaseUrl || !cfg.supabaseKey || !window.supabase) { $("#not-configured").hidden = false; paint(); return; }
  const db = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey);

  /* ---------- What each section looks like ---------- */
  const ICONS_HINT = "Lucide icon name, e.g. globe, award, palette (see lucide.dev/icons)";
  const CAT = ["web", "mobile", "design", "data", "other"];
  const SCHEMA = {
    profile: { label: "Profile", icon: "user-round", single: true, sub: "Your name, bio, contact links and media.", fields: [
      { k: "name", label: "Display name", req: true },
      { k: "roles", label: "Rotating roles on the home page", t: "list", hint: "One per line" },
      { k: "intro", label: "Home page introduction", t: "textarea" },
      { k: "bio_lead", label: "Bio: first paragraph", t: "textarea" },
      { k: "bio_body", label: "Bio: second paragraph", t: "textarea" },
      { k: "location", label: "Location" }, { k: "programme", label: "Programme line" },
      { k: "languages", label: "Languages" }, { k: "availability", label: "Availability", hint: "e.g. Open to internship from March 2027" },
      { k: "email", label: "Public email", t: "email" }, { k: "linkedin_url", label: "LinkedIn URL", t: "url" },
      { k: "github_user", label: "GitHub username" },
      { k: "photo_url", label: "Portrait photo", t: "file", accept: "image/*" },
      { k: "resume_url", label: "Résumé (PDF)", t: "file", accept: "application/pdf" },
      { k: "song_title", label: "Song title" }, { k: "song_desc", label: "Song description", t: "textarea" },
      { k: "song_url", label: "Song clip (MP3)", t: "file", accept: "audio/*" },
    ]},
    projects: { label: "Projects", icon: "folder-open", sub: "Shown on the Works page.", title: r => r.title, meta: r => `${r.category} · ${r.year}`, fields: [
      { k: "title", label: "Title", req: true }, { k: "category", label: "Category", t: "select", opts: CAT },
      { k: "year", label: "Year" }, { k: "role", label: "Your role" }, { k: "team", label: "Team", hint: "e.g. Solo, Group of 4" },
      { k: "summary", label: "One-line summary", t: "textarea" }, { k: "detail", label: "Full description", t: "textarea" },
      { k: "tools", label: "Tools / tech", t: "list", hint: "One per line" },
      { k: "image_url", label: "Cover image", t: "file", accept: "image/*" }, { k: "link_url", label: "Project link", t: "url" },
      { k: "icon", label: "Icon (used when there's no image)", t: "icon" },
    ]},
    education: { label: "Education", icon: "graduation-cap", sub: "Timeline on the Journey page.", title: r => r.title, meta: r => `${r.period} · ${r.institution}`, fields: [
      { k: "title", label: "Qualification", req: true }, { k: "institution", label: "Institution" }, { k: "period", label: "Period", hint: "e.g. 2021 – 2024" },
      { k: "tags", label: "Highlights (badges)", t: "list", hint: "One per line, e.g. CGPA: 3.75" },
      { k: "points", label: "Details (bullet points)", t: "list", hint: "One per line" },
    ]},
    skills: { label: "Skills & tools", icon: "wand-sparkles", sub: "Skills page. technical = Languages & frameworks, design = Design & media, tool = Platforms & tools, learning = Currently learning.", title: r => r.name, meta: r => [r.grp, r.evidence].filter(Boolean).join(" · "), fields: [
      { k: "name", label: "Name", req: true }, { k: "grp", label: "Group", t: "select", opts: ["technical", "design", "tool", "learning"] },
      { k: "evidence", label: "Where you used it", hint: "e.g. SmartEduGame back end. Evidence beats self-ratings." },
    ]},
    certificates: { label: "Certificates & awards", icon: "award", sub: "Shown on the Skills page, grouped by type.", title: r => r.title, meta: r => [r.category, r.issuer, r.year].filter(Boolean).join(" · "), fields: [
      { k: "title", label: "Title", req: true }, { k: "category", label: "Type", t: "select", opts: ["certification", "award", "competition"] },
      { k: "issuer", label: "Issuer" }, { k: "year", label: "Year" }, { k: "description", label: "Details (shown when opened)", t: "textarea" },
      { k: "image_url", label: "Certificate image", t: "file", accept: "image/*" }, { k: "icon", label: "Seal icon", t: "icon" },
    ]},
    qualities: { label: "Personal qualities", icon: "sprout", sub: "Flip cards on the About page.", title: r => r.title, meta: r => r.example, fields: [
      { k: "title", label: "Quality", req: true }, { k: "example", label: "Example (back of card)", t: "textarea" }, { k: "icon", label: "Icon", t: "icon" },
    ]},
    hobbies: { label: "Hobbies", icon: "music", sub: "On the Beyond page.", title: r => r.title, meta: r => r.description, fields: [
      { k: "title", label: "Hobby", req: true }, { k: "description", label: "Description", t: "textarea" }, { k: "icon", label: "Icon", t: "icon" },
    ]},
    gallery: { label: "Gallery", icon: "image", sub: "Photo grid on the Beyond page.", title: r => r.caption || "Untitled photo", meta: r => r.image_url ? "Image uploaded" : "No image yet", fields: [
      { k: "caption", label: "Caption" }, { k: "image_url", label: "Photo", t: "file", accept: "image/*" },
    ]},
    messages: { label: "Messages", icon: "inbox", sub: "Sent from the contact form.", readonly: true },
  };
  const ORDER = ["profile", "projects", "education", "skills", "certificates", "qualities", "hobbies", "gallery", "messages"];
  let current = "profile", rows = [];

  /* ---------- Auth ---------- */
  const show = (id) => ["#login-view", "#dash"].forEach(s => ($(s).hidden = s !== id));
  const start = async (session) => {
    if (!session) { show("#login-view"); $("#logout").hidden = true; paint(); return; }
    const { data: isAdmin, error } = await db.rpc("is_admin");
    if (error || !isAdmin) {
      await db.auth.signOut();
      loginErr("This account is not an admin.");
      show("#login-view"); return;
    }
    $("#logout").hidden = false; show("#dash"); buildNav(); open(location.hash.slice(1) || "profile");
  };
  const loginErr = (m) => { const e = $("#login-err"); e.textContent = m; e.hidden = !m; };
  $("#login-form").addEventListener("submit", async (e) => {
    e.preventDefault(); loginErr("");
    const b = $("button", e.target); b.disabled = true;
    const { data, error } = await db.auth.signInWithPassword({ email: $("#login-email").value.trim(), password: $("#login-pass").value });
    b.disabled = false;
    if (error) { loginErr("Wrong email or password."); return; }
    $("#login-pass").value = ""; start(data.session);
  });
  $("#logout").addEventListener("click", async () => { await db.auth.signOut(); location.hash = ""; start(null); toast("Signed out"); });

  /* ---------- Sidebar ---------- */
  const buildNav = async () => {
    const nav = $("#dash-nav"); nav.replaceChildren();
    ORDER.forEach(key => {
      const a = el("a", "dash-link"); a.href = "#" + key; a.dataset.key = key;
      a.append(ico(SCHEMA[key].icon), el("span", null, SCHEMA[key].label));
      if (key === "messages") a.append(el("span", "badge", ""));
      nav.append(a);
    });
    paint(nav); refreshUnread();
  };
  const refreshUnread = async () => {
    const { count } = await db.from("messages").select("id", { count: "exact", head: true }).eq("is_read", false);
    const b = $('.dash-link[data-key="messages"] .badge'); if (b) { b.textContent = count || ""; b.hidden = !count; }
  };
  addEventListener("hashchange", () => { const k = location.hash.slice(1); if (SCHEMA[k] && !$("#dash").hidden) open(k); });

  /* ---------- Section view ---------- */
  const open = async (key) => {
    if (!SCHEMA[key]) key = "profile";
    current = key; const S = SCHEMA[key];
    $$(".dash-link").forEach(a => a.setAttribute("aria-current", a.dataset.key === key ? "page" : "false"));
    $("#sec-title").textContent = S.label; $("#sec-sub").textContent = S.sub;
    $("#add-btn").hidden = !!(S.single || S.readonly);
    const body = $("#sec-body"); body.replaceChildren(el("p", "muted", "Loading…"));
    if (S.single) return renderProfile(body);
    const q = key === "messages" ? db.from("messages").select("*").order("created_at", { ascending: false })
                                 : db.from(key).select("*").order("sort").order("id");
    const { data, error } = await q;
    if (error) { body.replaceChildren(el("p", "err-box", error.message)); return; }
    rows = data; key === "messages" ? renderMessages(body) : renderList(body);
  };

  const renderList = (body) => {
    const S = SCHEMA[current];
    if (!rows.length) { body.replaceChildren(el("p", "muted empty", "Nothing here yet. Use “Add new” to create the first item.")); return; }
    const list = el("ol", "row-list");
    rows.forEach((r, i) => {
      const li = el("li", "row card");
      const lead = el("div", "row-ico");
      if (r.image_url) { const img = el("img"); img.src = r.image_url; img.alt = ""; lead.append(img); } else lead.append(ico(r.icon || S.icon));
      const txt = el("div", "row-txt"); txt.append(el("strong", null, S.title(r)), el("span", "muted", S.meta(r) || ""));
      const acts = el("div", "row-acts");
      const up = btn("icon-btn", "arrow-up", "", `Move ${S.title(r)} up`); up.disabled = i === 0;
      const down = btn("icon-btn", "arrow-down", "", `Move ${S.title(r)} down`); down.disabled = i === rows.length - 1;
      const edit = btn("icon-btn", "pencil", "", `Edit ${S.title(r)}`);
      const del = btn("icon-btn danger", "trash-2", "", `Delete ${S.title(r)}`);
      up.onclick = () => move(i, -1); down.onclick = () => move(i, 1);
      edit.onclick = () => editor(r, edit); del.onclick = () => remove(r);
      acts.append(up, down, edit, del); li.append(lead, txt, acts); list.append(li);
    });
    body.replaceChildren(list); paint(body);
  };

  const move = async (i, dir) => {
    const j = i + dir; if (j < 0 || j >= rows.length) return;
    [rows[i], rows[j]] = [rows[j], rows[i]];
    const updates = rows.map((r, idx) => ({ id: r.id, sort: idx + 1 }));
    const results = await Promise.all(updates.map(u => db.from(current).update({ sort: u.sort }).eq("id", u.id)));
    const err = results.find(r => r.error); if (err) toast("Couldn't reorder: " + err.error.message);
    open(current);
  };

  const remove = async (r) => {
    const S = SCHEMA[current];
    if (!confirm(`Delete “${S.title ? S.title(r) : r.name}”? This can't be undone.`)) return;
    const { error } = await db.from(current).delete().eq("id", r.id);
    if (error) return toast("Couldn't delete: " + error.message);
    toast("Deleted"); open(current); if (current === "messages") refreshUnread();
  };

  /* ---------- Messages ---------- */
  const renderMessages = (body) => {
    if (!rows.length) { body.replaceChildren(el("p", "muted empty", "No messages yet.")); return; }
    const list = el("ol", "row-list");
    rows.forEach(m => {
      const li = el("li", "msg card" + (m.is_read ? "" : " unread"));
      const head = el("div", "msg-head");
      head.append(el("strong", null, `${m.name}`), el("span", "muted", ` <${m.email}> · ${m.subject} · ${new Date(m.created_at).toLocaleString()}`));
      const text = el("p", "msg-text", m.message);
      const acts = el("div", "row-acts");
      const reply = el("a", "btn btn-ghost small"); reply.href = `mailto:${encodeURIComponent(m.email)}?subject=${encodeURIComponent("Re: " + m.subject)}`; reply.append(ico("reply"), document.createTextNode(" Reply"));
      const read = btn("btn btn-ghost small", m.is_read ? "mail" : "mail-open", m.is_read ? "Mark unread" : "Mark read");
      read.onclick = async () => { const { error } = await db.from("messages").update({ is_read: !m.is_read }).eq("id", m.id); if (error) return toast(error.message); open("messages"); refreshUnread(); };
      const del = btn("btn btn-ghost small danger", "trash-2", "Delete"); del.onclick = () => remove({ ...m, name: m.name });
      acts.append(reply, read, del); li.append(head, text, acts); list.append(li);
    });
    body.replaceChildren(list); paint(body);
  };
  SCHEMA.messages.title = r => `message from ${r.name}`;

  /* ---------- Form building ---------- */
  const fieldInput = (f, value, form) => {
    const wrap = el("div", "field" + (f.t === "textarea" || f.t === "list" || f.t === "file" ? " full" : ""));
    const id = "f-" + f.k; const label = el("label", null, f.label + (f.req ? " *" : "")); label.htmlFor = id;
    let input;
    if (f.t === "textarea" || f.t === "list") { input = el("textarea"); input.rows = f.t === "list" ? 4 : 3; input.value = f.t === "list" ? (value || []).join("\n") : (value ?? ""); }
    else if (f.t === "select") { input = el("select"); f.opts.forEach(o => { const op = el("option", null, o); op.value = o; input.append(op); }); input.value = value || f.opts[0]; }
    else { input = el("input"); input.type = { number: "number", url: "url", email: "email" }[f.t] || "text"; input.value = value ?? ""; if (f.min != null) input.min = f.min; if (f.max != null) input.max = f.max; }
    input.id = id; input.name = f.k; if (f.req) input.required = true;
    wrap.append(label, input);

    if (f.t === "icon") {
      const prev = el("span", "icon-preview"); wrap.classList.add("with-preview"); wrap.append(prev);
      const upd = () => { prev.replaceChildren(ico(input.value.trim() || "sparkles")); paint(prev); };
      input.addEventListener("input", upd); upd(); input.placeholder = "e.g. globe";
    }
    if (f.t === "file") {
      input.type = "url"; input.placeholder = "Upload a file, or paste an https:// link";
      const row = el("div", "upload-row");
      const pick = el("input"); pick.type = "file"; pick.accept = f.accept; pick.id = id + "-file"; pick.className = "visually-hidden";
      const pickLbl = el("label", "btn btn-ghost small"); pickLbl.htmlFor = pick.id; pickLbl.append(ico("upload"), document.createTextNode(" Upload"));
      const clear = btn("btn btn-ghost small", "x", "Remove"); clear.onclick = () => { input.value = ""; preview(); };
      const pv = el("div", "upload-preview");
      const preview = () => {
        pv.replaceChildren(); const v = input.value;
        if (!v) return;
        if ((f.accept || "").startsWith("image")) { const img = el("img"); img.src = v; img.alt = "Preview"; pv.append(img); }
        else { const a = el("a", null, "Open current file"); a.href = v; a.target = "_blank"; a.rel = "noopener"; pv.append(a); }
      };
      pick.addEventListener("change", async () => {
        const file = pick.files[0]; if (!file) return;
        if (file.size > 15 * 1024 * 1024) return toast("File is larger than 15 MB");
        pickLbl.classList.add("disabled"); toast("Uploading…");
        const safe = file.name.toLowerCase().replace(/[^a-z0-9.\-]+/g, "-");
        const path = `${current}/${Date.now()}-${safe}`;
        const { error } = await db.storage.from("media").upload(path, file, { upsert: false, contentType: file.type });
        pickLbl.classList.remove("disabled");
        if (error) return toast("Upload failed: " + error.message);
        input.value = db.storage.from("media").getPublicUrl(path).data.publicUrl; preview(); toast("Uploaded. Remember to save.");
      });
      input.addEventListener("change", preview);
      row.append(pickLbl, pick, clear); wrap.append(row, pv); preview();
    }
    if (f.hint || (f.t === "icon")) wrap.append(el("small", "hint", f.hint || ICONS_HINT));
    return wrap;
  };
  const readForm = (fields, form) => {
    const out = {};
    for (const f of fields) {
      const v = form.elements[f.k].value;
      if (f.t === "list") out[f.k] = v.split("\n").map(s => s.trim()).filter(Boolean);
      else if (f.t === "number") out[f.k] = v === "" ? 0 : Math.max(f.min ?? -1e9, Math.min(f.max ?? 1e9, Math.round(+v)));
      else out[f.k] = v.trim();
      if ((f.t === "url" || f.t === "file") && out[f.k] && !/^https:\/\//i.test(out[f.k]) && !/^assets\/[\w\-\/]+\.[a-z0-9]+$/i.test(out[f.k])) throw new Error(`${f.label} must start with https:// (or be a site file under assets/)`);
      if (f.req && !out[f.k]) throw new Error(`${f.label} is required`);
    }
    return out;
  };

  /* ---------- Profile (single row) ---------- */
  const renderProfile = async (body) => {
    const { data, error } = await db.from("profile").select("*").eq("id", 1).maybeSingle();
    if (error) { body.replaceChildren(el("p", "err-box", error.message)); return; }
    const form = el("form", "card form-grid"); form.noValidate = true;
    SCHEMA.profile.fields.forEach(f => form.append(fieldInput(f, data ? data[f.k] : "", form)));
    const save = el("button", "btn btn-primary"); save.type = "submit"; save.append(ico("save"), document.createTextNode(" Save profile"));
    const bar = el("div", "form-actions full"); bar.append(save); form.append(bar);
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      let values; try { values = readForm(SCHEMA.profile.fields, form); } catch (err) { return toast(err.message); }
      save.disabled = true;
      const { error } = await db.from("profile").upsert({ id: 1, ...values, updated_at: new Date().toISOString() });
      save.disabled = false;
      toast(error ? "Couldn't save: " + error.message : "Profile saved");
    });
    body.replaceChildren(form); paint(body);
  };

  /* ---------- Create / edit dialog ---------- */
  const modal = $("#editor"); let lastFocus;
  const closeEditor = () => { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); lastFocus && lastFocus.focus(); };
  $$("[data-close]", modal).forEach(b => b.addEventListener("click", closeEditor));
  addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeEditor(); });

  const editor = (row, from) => {
    lastFocus = from; const S = SCHEMA[current];
    $("#editor-title").textContent = row ? `Edit ${S.label.toLowerCase().replace(/s$/, "")}` : `New ${S.label.toLowerCase().replace(/s$/, "")}`;
    const form = $("#editor-form"); form.replaceChildren(); form.className = "form-grid";
    S.fields.forEach(f => form.append(fieldInput(f, row ? row[f.k] : (f.t === "select" ? f.opts[0] : ""), form)));
    const save = el("button", "btn btn-primary"); save.type = "submit"; save.append(ico("save"), document.createTextNode(row ? " Save changes" : " Create"));
    const cancel = btn("btn btn-ghost", null, "Cancel"); cancel.onclick = closeEditor;
    const bar = el("div", "form-actions full"); bar.append(cancel, save); form.append(bar);
    form.onsubmit = async (e) => {
      e.preventDefault();
      let values; try { values = readForm(S.fields, form); } catch (err) { return toast(err.message); }
      save.disabled = true;
      const res = row ? await db.from(current).update(values).eq("id", row.id)
                      : await db.from(current).insert({ ...values, sort: rows.length + 1 });
      save.disabled = false;
      if (res.error) return toast("Couldn't save: " + res.error.message);
      toast(row ? "Saved" : "Created"); closeEditor(); open(current);
    };
    paint(form); modal.classList.add("open"); modal.setAttribute("aria-hidden", "false");
    const first = $("input, textarea, select", form); first && first.focus();
  };
  $("#add-btn").addEventListener("click", (e) => editor(null, e.currentTarget));

  /* ---------- Boot ---------- */
  paint();
  db.auth.getSession().then(({ data }) => start(data.session));
})();
