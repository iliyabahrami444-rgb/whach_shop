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

// مشخصات فنی + گالری چندعکسی در فرم محصول
(function () {
  const G = ["مردانه", "زنانه", "یونیسکس"], M = ["کوارتز", "اتوماتیک", "کوکی", "هوشمند"];
  const opt = a => '<option value="">—</option>' + a.map(x => `<option>${x}</option>`).join("");
  pForm.image.closest("label").insertAdjacentHTML("afterend", `
  <label>عکس‌های بیشتر (گالری، چند عکس با هم)<input name="gallery" type="file" accept="image/*" multiple></label>
  <div id="galBox" style="display:flex;flex-wrap:wrap;gap:10px"></div>
  <label>جنسیت<select name="gender">${opt(G)}</select></label>
  <label>نوع موتور<select name="movement">${opt(M)}</select></label>
  <label>جنس بند<input name="strap" placeholder="مثلاً چرم، استیل"></label>
  <label>قطر بدنه (میلی‌متر)<input name="case_size" type="number" min="0"></label>
  <label>مقاومت در برابر آب<input name="water_resistance" placeholder="مثلاً ۵۰ متر"></label>`);
  // قیمت اصلی + قیمت تخفیف‌خورده
  const pl = pForm.price.closest("label"); pl.firstChild.textContent = "قیمت اصلی (تومان)";
  pl.insertAdjacentHTML("afterend", '<label>قیمت با تخفیف (تومان) — اختیاری<input name="sale" type="number" min="0" placeholder="خالی بگذار = بدون تخفیف"></label><p id="discPrev" style="margin:0;color:var(--gold2)"></p>');
  const fa2 = n => Number(n).toLocaleString("fa-IR");
  const prev = () => {
    const o = +pForm.price.value, s = +pForm.sale.value, el = document.getElementById("discPrev");
    el.textContent = !s ? "" : (o && s < o) ? `تخفیف: ${fa2(Math.max(1, Math.round((o - s) / o * 100)))}٪ — مشتری ${fa2(s)} تومان می‌پردازد` : "⚠ قیمت تخفیف باید کمتر از قیمت اصلی باشد";
  };
  pForm.price.addEventListener("input", prev); pForm.sale.addEventListener("input", prev);
  let gal = [];
  const renderGal = () => galBox.innerHTML = gal.map((u, i) => `<span style="position:relative"><img class="thumb" src="${img(u)}" alt="">
    <button type="button" data-rm="${i}" style="position:absolute;top:-8px;left:-8px;padding:0 8px">×</button></span>`).join("");
  galBox.onclick = e => { if (e.target.dataset.rm !== undefined) { gal.splice(+e.target.dataset.rm, 1); renderGal(); } };
  const K = ["gender", "movement", "strap", "case_size", "water_resistance"];
  pList.addEventListener("click", e => {
    const id = e.target.dataset.edit; if (!id) return;
    const p = products.find(x => x.id == id);
    K.forEach(k => pForm[k].value = p[k] ?? ""); gal = [...(p.images || [])]; renderGal();
    pForm.price.value = p.old_price || p.price; pForm.sale.value = p.old_price ? p.price : ""; prev();
  });
  cancel.addEventListener("click", () => { gal = []; renderGal(); prev(); });
  async function up(file) {
    const path = Date.now() + "-" + Math.random().toString(36).slice(2) + "." + file.name.split(".").pop();
    const r = await sb.storage.from("watch-images").upload(path, file);
    if (r.error) throw r.error;
    return sb.storage.from("watch-images").getPublicUrl(path).data.publicUrl;
  }
  pForm.onsubmit = async e => {
    e.preventDefault(); saveBtn.disabled = true; pMsg.textContent = "در حال ذخیره…";
    try {
      let main = editImg;
      if (pForm.image.files[0]) main = await up(pForm.image.files[0]);
      for (const f of pForm.gallery.files) gal.push(await up(f));
      const v = k => pForm[k].value.trim() || null;
      const orig = +pForm.price.value, sale = pForm.sale.value ? +pForm.sale.value : 0;
      if (sale && sale >= orig) throw new Error("قیمت تخفیف باید کمتر از قیمت اصلی باشد");
      const row = {name: pForm.name.value, brand: pForm.brand.value, price: sale || orig, old_price: sale ? orig : null, stock: +pForm.stock.value,
        description: pForm.description.value, image_url: main || gal[0] || null, images: gal,
        gender: v("gender"), movement: v("movement"), strap: v("strap"),
        case_size: pForm.case_size.value ? +pForm.case_size.value : null, water_resistance: v("water_resistance")};
      const id = pForm.id.value;
      const {error} = id ? await sb.from("products").update(row).eq("id", id) : await sb.from("products").insert(row);
      if (error) throw error;
      pMsg.textContent = id ? "تغییرات ذخیره شد." : "ساعت اضافه شد.";
      resetForm(); gal = []; renderGal(); prev(); loadProducts();
    } catch (err) { pMsg.textContent = "ذخیره نشد: " + err.message; }
    saveBtn.disabled = false;
  };
})();
