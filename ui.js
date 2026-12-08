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
    let list = products.filter(p => (!brand || p.brand === brand) && (+p.price <= mx) && (!$("stockOnly").checked || p.stock > 0)
      && (!q || (p.name + " " + (p.brand || "") + " " + (p.description || "")).toLowerCase().includes(q)));
    const so = $("sortSel").value;
    if (so === "cheap") list.sort((a, c) => a.price - c.price);
    if (so === "exp") list.sort((a, c) => c.price - a.price);
    if (so === "name") list.sort((a, c) => a.name.localeCompare(c.name, "fa"));
    $("resCount").textContent = fa(list.length) + " ساعت";
    $("maxLbl").textContent = rngReady ? toman(r.value) : "";
    grid.innerHTML = list.length ? list.map(p => `<article class="card" style="cursor:pointer" onclick="if(!event.target.dataset.add)location.href='product.html?id=${p.id}'">
    <img src="${img(p.image_url)}" alt="${esc(p.name)}" loading="lazy"><div class="body"><span class="brand">${esc(p.brand)}</span>
    <h3>${esc(p.name)}</h3><p class="desc">${esc(p.description)}</p><div class="row"><strong>${toman(p.price)}</strong>
    ${p.stock > 0 ? `<button data-add="${p.id}">افزودن</button>` : '<span class="out">ناموجود</span>'}</div></div></article>`).join("")
      : '<p class="msg">ساعتی با این فیلترها پیدا نشد.</p>';
  };
  $("chips").onclick = e => { if (e.target.dataset.b !== undefined) { brand = e.target.dataset.b; render(); } };
  s.oninput = $("sortSel").onchange = $("stockOnly").onchange = $("maxPrice").oninput = () => render();
  if (products.length) render();
})();
