// این دو مقدار را از داشبورد Supabase کپی کنید (راهنما مرحله ۴)
const SUPABASE_URL = "https://YOUR-PROJECT.supabase.co";
const SUPABASE_KEY = "YOUR-ANON-OR-PUBLISHABLE-KEY";

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const toman = n => Number(n || 0).toLocaleString("fa-IR") + " تومان";
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const img = u => (typeof u === "string" && u.startsWith("https://")) ? esc(u) : "";
