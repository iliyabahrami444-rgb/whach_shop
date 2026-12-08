const SUPABASE_URL = "https://qsdimssalscdcqmzidiz.supabase.co";

const SUPABASE_KEY = "sb_publishable_tikIYb6LQL72wnD8yQZRag_LZPRw2y7";

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const toman = n =>
  Number(n || 0).toLocaleString("fa-IR") + " تومان";

const esc = s =>
  String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);

const img = u =>
  typeof u === "string" && u.startsWith("https://")
    ? esc(u)
    : "";
