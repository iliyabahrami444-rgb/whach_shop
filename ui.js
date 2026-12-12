// نام فروشگاه با فونت لاله‌زار + نوار فیلتر جدید
(function () {
  const NAME = "فروشگاه ساعت بابایی";
  const lk = document.createElement("link");
  lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Lalezar&display=swap";
  document.head.appendChild(lk);
  const st = document.createElement("style");
  st.textContent = `
header h1{font-family:Lalezar,Vazirmatn,sans-serif;font-weight:400;font-size:clamp(1.5rem,5.5vw,2rem)}
.fbar{display:grid;gap:14px;padding:16px;margin-bottom:22px;border-radius:20px;background:linear-gradient(160deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:1px solid var(--line);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 14px 40px rgba(0,0,0,.3);animation:rise .7s .2s backwards}
.chips{display:flex;gap:8px;overflow-x:auto;padding:2px 2px 6px;scrollbar-width:none}
.chips::-webkit-scrollbar{display:none}
.chips button{flex:none;border-radius:999px;padding:6px 16px;font-size:.9rem}
.chips button.on{background:linear-gradient(135deg,rgba(224,181,106,.65),rgba(224,181,106,.2));border-color:var(--gold);box-shadow:0 0 18px rgba(224,181,106,.35)}
.frow{display:flex;flex-wrap:wrap;gap:12px;align-items:center}
.frow select{width:auto}
.frow label{display:flex;align-items:center;gap:8px;color:var(--ink);font-size:.95rem}
.tog input{width:18px;height:18px;accent-color:#e0b56a}
.rng{flex:1;min-width:160px;accent-color:#e0b56a;padding:0;border:0;background:none;backdrop-filter:none;box-shadow:none!important}
.rescount{color:var(--muted);font-size:.9rem;margin-inline-start:auto}
#maxLbl{color:var(--gold2)}`;
  document.head.appendChild(st);

  document.title = NAME;
  const h1 = document.querySelector("header h1");
  if (h1) h1.innerHTML = 'فروشگاه ساعت <span>بابایی</span>';
  document.querySelectorAll("#intro text").forEach(t => { if (t.textContent.trim() === "فروشگاه ساعت") t.textContent = "ساعت بابایی"; });

  const box = document.querySelector(".filters");
  if (!box || typeof products === "undefined") return;
  const $ = id => document.getElementById(id);
  const fa = n => Number(n).toLocaleString("fa-IR");

  const bar = document.createElement("div");
  bar.className = "fbar";
  bar.innerHTML = `<div class="chips" id="chips"></div>
  <div class="frow"><select id="sortSel"><option value="new">جدیدترین</option><option value="cheap">ارزان‌ترین</option>
  <option value="exp">گران‌ترین</option><option value="name">بر اساس نام</option></select>
  <select id="gSel"><option value="">همه (جنسیت)</option><option>مردانه</option><option>زنانه</option><option>یونیسکس</option></select>
  <select id="mSel"><option value="">همه‌ی موتورها</option><option>کوارتز</option><option>اتوماتیک</option><option>کوکی</option><option>هوشمند</option></select>
  <label class="tog"><input type="checkbox" id="stockOnly"> فقط موجودها</label><span class="rescount" id="resCount"></span></div>
  <div class="frow" id="rngRow"><label>حداکثر قیمت: <strong id="maxLbl"></strong></label><input type="range" class="rng" id="maxPrice"></div>`;
  const s = $("search"), b = $("brandSel");
  bar.prepend(s);
  if (b) { b.hidden = true; bar.appendChild(b); } // برای سازگاری با کد اصلی نگه داشته می‌شود
  box.replaceWith(bar);

  let brand = "", brandKey = null, rngReady = false;
  window.render = function () {
    const brands = [...new Set(products.map(p => p.brand).filter(Boolean))];
    if (brands.join("|") !== brandKey) {
      brandKey = brands.join("|");
      $("chips").innerHTML = ["", ...brands].map(x => `<button data-b="${esc(x)}">${x ? esc(x) : "همه‌ی برندها"}</button>`).join("");
    }
    $("chips").querySelectorAll("button").forEach(x => x.classList.toggle("on", x.dataset.b === brand));
    const r = $("maxPrice");
    if (!rngReady && products.length) {
      const top = Math.max(...products.map(p => +p.price || 0));
      r.min = 0; r.max = top; r.step = Math.max(1, Math.round(top / 100)); r.value = top; rngReady = true;
      $("rngRow").hidden = top <= 0;
    }
    const q = s.value.trim().toLowerCase(), mx = rngReady ? +r.value : Infinity;
    let list = products.filter(p => (!brand || p.brand === brand) && (+p.price <= mx) && (!$("gSel").value || p.gender === $("gSel").value) && (!$("mSel").value || p.movement === $("mSel").value) && (!$("stockOnly").checked || p.stock > 0)
      && (!q || (p.name + " " + (p.brand || "") + " " + (p.description || "")).toLowerCase().includes(q)));
    const so = $("sortSel").value;
    if (so === "cheap") list.sort((a, c) => a.price - c.price);
    if (so === "exp") list.sort((a, c) => c.price - a.price);
    if (so === "name") list.sort((a, c) => a.name.localeCompare(c.name, "fa"));
    $("resCount").textContent = fa(list.length) + " ساعت";
    $("maxLbl").textContent = rngReady ? toman(r.value) : "";
    grid.innerHTML = list.length ? list.map(p => `<article class="card${p.stock > 0 ? "" : " sold"}" style="cursor:pointer" onclick="if(!event.target.dataset.add)location.href='product.html?id=${p.id}'">${p.stock <= 0 ? '<span class="soldtag">ناموجود</span>' : p.stock <= 3 ? `<span class="soldtag low">فقط ${fa(p.stock)} عدد مانده</span>` : ""}
    <img src="${img(p.image_url)}" alt="${esc(p.name)}" loading="lazy"><div class="body"><span class="brand">${esc(p.brand)}</span>
    <h3>${esc(p.name)}</h3><p class="desc">${esc(p.description)}</p><div class="row">${window.priceHTML ? priceHTML(p) : `<strong>${toman(p.price)}</strong>`}
    ${p.stock > 0 ? `<button data-add="${p.id}">افزودن</button>` : '<span class="out">ناموجود</span>'}</div></div></article>`).join("")
      : '<p class="msg">ساعتی با این فیلترها پیدا نشد.</p>';
  };
  $("chips").onclick = e => { if (e.target.dataset.b !== undefined) { brand = e.target.dataset.b; render(); } };
  s.oninput = $("sortSel").onchange = $("stockOnly").onchange = $("maxPrice").oninput = $("gSel").onchange = $("mSel").onchange = () => render();
  if (products.length) render();
})();

// بخش‌های پایین صفحه + فوتر
(function () {
  const main = document.querySelector("main");
  if (!main || !document.getElementById("grid")) return;
  const st = document.createElement("style");
  st.textContent = `
.sec2{max-width:1100px;margin:70px auto 0;padding:0 18px}
.sec2 h2{font-size:clamp(1.4rem,4vw,2rem);margin:0 0 6px}
.sec2>p{color:var(--muted);margin:0 0 22px}
.feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.feat{padding:28px;border-radius:34px;border:1px solid var(--line);background:radial-gradient(circle at 80% 0,rgba(236,138,92,.16),transparent 60%),linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.02));backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px)}
.num{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:1.5rem;color:#2a1a08;background:linear-gradient(135deg,#f6c77a,#ec8a5c);box-shadow:0 0 34px rgba(236,138,92,.5);margin-bottom:18px}
.feat h3{margin:0 0 6px;font-size:1.3rem}.feat p{margin:0;color:var(--muted)}
.rv{opacity:0;transform:translateY(40px);transition:opacity .9s,transform .9s cubic-bezier(.2,.8,.2,1)}
.rv.in{opacity:1;transform:none}
footer.bf{margin-top:90px;padding:56px 18px 44px;text-align:center;border-top:1px solid var(--line);background:linear-gradient(180deg,transparent,rgba(30,60,120,.28))}
.bf .big{font:900 clamp(2.6rem,12vw,7rem)/1 "Arial Black",Impact,system-ui,sans-serif;background:linear-gradient(180deg,#e0b56a 10%,rgba(224,181,106,.12) 95%);-webkit-background-clip:text;background-clip:text;color:transparent}
.bf .tag{font-family:monospace;letter-spacing:.5em;color:var(--muted);margin:14px 0 28px}
.bf small{color:var(--muted)}`;
  document.head.appendChild(st);
  const card = (n, t, d) => `<div class="feat rv"><div class="num">${n}</div><h3>${t}</h3><p>${d}</p></div>`;
  const year = new Date().toLocaleDateString("fa-IR", {year: "numeric"});
  main.insertAdjacentHTML("afterend", `
<section class="sec2"><h2 class="rv">چرا ساعت بابایی؟</h2><p class="rv">خرید ساعت، ساده و بی‌دردسر</p><div class="feats">
${card("✦", "انتخاب آسان", "با فیلتر برند و قیمت، ساعت دلخواهت را در چند ثانیه پیدا کن.")}
${card("✓", "ثبت‌نام سریع", "با شماره موبایل و رمز، در چند ثانیه حساب بساز و سفارش‌هایت را یک‌جا ببین.")}
${card("☏", "هماهنگی تلفنی", "بعد از ثبت سفارش با شما تماس می‌گیریم تا همه‌چیز را هماهنگ کنیم.")}
</div></section>
<section class="sec2"><h2 class="rv">مراحل خرید</h2><p class="rv">از انتخاب تا تحویل، در سه قدم</p><div class="feats">
${card("۱", "انتخاب ساعت", "از میان ساعت‌ها مدل دلخواهت را به سبد اضافه کن.")}
${card("۲", "ثبت سفارش", "وارد حساب خودت شو (یا ثبت‌نام کن) و سفارش را در سبد خرید ثبت کن.")}
${card("۳", "تماس و ارسال", "با شما تماس می‌گیریم و ساعت برایتان ارسال می‌شود.")}
</div></section>
<footer class="bf"><div class="big rv">BABAEI WATCH</div><div class="tag">Timeless Elegance</div>
<small>© ${year} — تمامی حقوق برای ساعت بابایی محفوظ است.</small></footer>`);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold: .15});
  document.querySelectorAll(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 3) * .12 + "s"; io.observe(el); });
})();

// کد پیگیری هنگام ثبت سفارش + بخش پیگیری سفارش
(function () {
  if (!document.getElementById("orderForm")) return;
  const en = s => String(s || "").replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const code = () => "BW-" + Array.from(crypto.getRandomValues(new Uint8Array(6)), b => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
  orderForm.onsubmit = async e => {
    e.preventDefault();
    const it = items(); if (!it.length) return;
    const f = Object.fromEntries(new FormData(orderForm)); f.phone = en(f.phone);
    const tc = code();
    const {error} = await sb.from("orders").insert({...f, track_code: tc,
      items: it.map(({p, q}) => ({id: p.id, name: p.name, price: p.price, qty: q})),
      total: it.reduce((s, {p, q}) => s + p.price * q, 0)});
    if (error) { orderMsg.textContent = "ثبت سفارش ناموفق بود، دوباره امتحان کنید."; return; }
    cart = {}; save(); showCart(); orderForm.reset();
    orderMsg.innerHTML = `سفارش ثبت شد ✓<br>کد پیگیری شما: <b style="color:var(--gold2);font-size:1.3em;user-select:all" dir="ltr">${tc}</b><br><small>این کد را یادداشت کنید تا وضعیت سفارش را ببینید.</small>`;
  };
  const st = document.createElement("style");
  st.textContent = `.trk{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0}
.trk span{padding:6px 14px;border-radius:999px;border:1px solid var(--line);color:var(--muted);transition:.4s}
.trk span.on{color:#2a1a08;background:linear-gradient(135deg,#f6c77a,#ec8a5c);box-shadow:0 0 20px rgba(236,138,92,.45)}`;
  document.head.appendChild(st);
  document.querySelector("main").insertAdjacentHTML("afterend", `
<section class="sec2" id="track"><h2>پیگیری سفارش</h2><p>کد پیگیری و شماره‌ای که موقع سفارش وارد کردی را بنویس.</p>
<form id="trForm" class="panel" style="max-width:560px"><input name="c" placeholder="کد پیگیری (مثلاً BW-7K2QXM)" required dir="ltr">
<input name="p" placeholder="شماره تماس" required inputmode="tel" dir="ltr"><button>بررسی وضعیت</button><div id="trRes"></div></form></section>`);
  trForm.onsubmit = async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(trForm));
    trRes.textContent = "در حال بررسی…";
    const {data, error} = await sb.rpc("track_order", {p_code: en(f.c).trim().toUpperCase(), p_phone: en(f.p).replace(/\D/g, "")});
    const o = data && data[0];
    if (error || !o) { trRes.textContent = "سفارشی با این مشخصات پیدا نشد."; return; }
    const steps = ["جدید", "در حال ارسال", "تحویل شد"], i = steps.indexOf(o.status);
    trRes.innerHTML = `<div class="trk">${o.status === "لغو شد" ? '<b class="out">این سفارش لغو شده است.</b>'
      : steps.map((s, k) => `<span class="${k <= i ? "on" : ""}">${s === "جدید" ? "ثبت شد" : s}</span>`).join("")}</div>
      <p style="margin:0">${(o.items || []).map(x => esc(x.name) + " × " + Number(x.qty).toLocaleString("fa-IR")).join("، ")}<br>
      <b>${toman(o.total)}</b> · <small>${new Date(o.created_at).toLocaleDateString("fa-IR")}</small></p>`;
  };
})();
