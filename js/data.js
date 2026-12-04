/* Data layer: reads content from Supabase, or falls back to placeholder content. */
(() => {
  const cfg = window.PORTFOLIO_CONFIG || {};
  const TABLES = ["qualities", "education", "projects", "skills", "certificates", "hobbies", "gallery"];
  let client = null;
  const db = () => {
    if (!client && cfg.supabaseUrl && cfg.supabaseKey && window.supabase)
      client = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseKey);
    return client;
  };
  const demo = () => ({ ...structuredClone(window.DEFAULT_CONTENT), source: "demo" });

  window.Data = {
    TABLES, db,
    async load() {
      const c = db();
      if (!c) return demo();
      try {
        const [prof, ...rest] = await Promise.all([
          c.from("profile").select("*").eq("id", 1).maybeSingle(),
          ...TABLES.map(t => c.from(t).select("*").order("sort").order("id")),
        ]);
        [prof, ...rest].forEach(r => { if (r.error) throw r.error; });
        const out = { profile: prof.data || window.DEFAULT_CONTENT.profile, source: "live" };
        TABLES.forEach((t, i) => (out[t] = rest[i].data));
        return out;
      } catch (e) {
        console.warn("Database unavailable, showing placeholder content:", e.message);
        return demo();
      }
    },
    async sendMessage(msg) {
      const c = db();
      if (!c) return { demo: true };
      const { error } = await c.from("messages").insert(msg);
      if (error) throw error;
      return {};
    },
  };
})();
