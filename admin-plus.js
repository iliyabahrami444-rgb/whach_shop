// امکانات اضافه‌ی پنل مدیریت: آمار، فیلتر سفارش‌ها، خروجی اکسل
(function () {
  const st = document.createElement("style");
  st.textContent = `
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-bottom:18px}
.stat{padding:18px;border-radius:26px;border:1px solid var(--line);background:linear-gradient(160deg,rgba(255,255,255,.12),rgba(255,255,255,.03));backdrop-filter:blur(20px) saturate(150%);-webkit-backdrop-filter:blur(20px) saturate(150%);animation:rise .6s backwards}
.stat b{display:block;font-size:1.45rem;color:var(--gold2)}.stat small{color:var(--muted)}
.otools{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.otools button.on{background:linear-gradient(135deg,rgba(246,199,122,.6),rgba(236,138,92,.25));border-color:var(--gold)}`;
  document.head.appendChild(st);
  const fa = n => Number(n).toLocaleString("fa-IR");

  // ۱. کارت‌های آمار
  const stats = document.createElement("div"); stats.className = "stats"; app.prepend(stats);
  async function refresh() {
    if (app.hidden) return;
    const [p, o] = await Promise.all([sb.from("products").select("stock"), sb.from("orders").select("total,status")]);
    const ps = p.data || [], os = o.data || [];
    const sales = os.filter(x => x.status !== "لغو شد").reduce((s, x) => s + (+x.total || 0), 0);
    stats.innerHTML = [[fa(ps.length), "ساعت در فروشگاه"], [fa(ps.filter(x => x.stock <= 0).length), "ناموجود"],
      [fa(os.filter(x => x.status === "جدید").length), "سفارش جدید"], [toman(sales), "مجموع فروش"]]
      .map(([b, s]) => `<div class="stat"><b>${b}</b><small>${s}</small></div>`).join("");
  }
  new MutationObserver(refresh).observe(pList, {childList: true});
  new MutationObserver(refresh).observe(app, {attributes: true, attributeFilter: ["hidden"]});

  // ۲. فیلتر سفارش‌ها بر اساس وضعیت  +  ۳. خروجی اکسل
  const tools = document.createElement("div"); tools.className = "otools";
  tools.innerHTML = ["همه", ...STATUSES].map(s => `<button class="ghost${s === "همه" ? " on" : ""}" data-f="${s}">${s}</button>`).join("")
    + '<button id="csvBtn">⬇ خروجی اکسل سفارش‌ها</button>';
  secO.prepend(tools);
  let filt = "همه";
  const applyF = () => oList.querySelectorAll("select[data-order]").forEach(s => {
    s.closest(".line").hidden = filt !== "همه" && s.value !== filt;
  });
  tools.onclick = e => {
    const f = e.target.dataset.f; if (!f) return;
    filt = f; tools.querySelectorAll("[data-f]").forEach(b => b.classList.toggle("on", b.dataset.f === f)); applyF();
  };
  new MutationObserver(applyF).observe(oList, {childList: true});
  oList.addEventListener("change", () => setTimeout(() => { applyF(); refresh(); }, 400));
  document.getElementById("csvBtn").onclick = async () => {
    const {data} = await sb.from("orders").select("*").order("created_at", {ascending: false});
    const rows = [["شماره", "تاریخ", "نام", "تلفن", "آدرس", "اقلام", "مبلغ", "وضعیت"],
      ...(data || []).map(o => [o.id, new Date(o.created_at).toLocaleString("fa-IR"), o.customer_name, o.phone, o.address,
        (o.items || []).map(i => i.name + " × " + i.qty).join(" | "), o.total, o.status])];
    const csv = "\ufeff" + rows.map(r => r.map(v => '"' + String(v ?? "").replace(/"/g, '""') + '"').join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], {type: "text/csv;charset=utf-8"})); a.download = "orders.csv"; a.click();
  };
  refresh();
})();
