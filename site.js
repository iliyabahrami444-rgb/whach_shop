// امکانات مشترک: منو، فوتر، دکمه‌ی ارتباط، نوار پیشرفت، و بخش‌های غنی‌ترِ صفحه‌ی اصلی
(function () {
  const $ = id => document.getElementById(id), I = typeof INFO !== "undefined" ? INFO : {};
  const fa = n => Number(n).toLocaleString("fa-IR");
  const grid = $("grid"), store = !!grid;
  const lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Lalezar&display=swap"; document.head.appendChild(lk);
  const st = document.createElement("style");
  st.textContent = `
html{scroll-behavior:smooth}#grid,#track{scroll-margin-top:96px}
header h1{font-family:Lalezar,Vazirmatn,sans-serif;font-weight:400;font-size:clamp(1.4rem,5vw,2rem)}
header h1 span{background:linear-gradient(90deg,#e0b56a,#f8e1ad,#e0b56a);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 3s linear infinite}
@media(max-width:520px){body.store header{flex-wrap:wrap;justify-content:center;border-radius:28px;padding:10px 14px}body.store header h1{width:100%;text-align:center}}
.btn{display:inline-block;padding:10px 22px;border-radius:999px;color:var(--ink);text-decoration:none;border:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06));backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:inset 0 1px 1px rgba(255,255,255,.35),0 8px 24px rgba(0,0,0,.25);transition:.35s cubic-bezier(.3,1.4,.5,1)}
.btn:hover{transform:translateY(-3px) scale(1.03)}.btn.pri{background:linear-gradient(135deg,rgba(246,199,122,.55),rgba(236,138,92,.25));border-color:rgba(246,199,122,.5)}
#prog{position:fixed;top:0;left:0;right:0;height:3px;z-index:300;transform-origin:right;transform:scaleX(0);background:linear-gradient(90deg,#f6c77a,#ec8a5c)}
.menu{position:relative}.mpop{position:absolute;top:calc(100% + 12px);left:0;min-width:220px;padding:10px;border-radius:26px;display:grid;gap:2px;opacity:0;visibility:hidden;transform:translateY(-8px) scale(.96);transition:.3s;z-index:30;background:rgba(14,19,32,.8);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid var(--line);box-shadow:0 20px 50px rgba(0,0,0,.5)}
.mpop.open{opacity:1;visibility:visible;transform:none}
.mpop a,.mpop button{display:block;width:100%;text-align:right;padding:10px 14px;border-radius:16px;color:var(--ink);text-decoration:none;background:none;border:0;box-shadow:none;backdrop-filter:none;font:inherit;cursor:pointer}
.mpop a:hover,.mpop button:hover{background:rgba(255,255,255,.1);transform:none}.mpop button::after{display:none}
.fab{position:fixed;left:16px;bottom:16px;z-index:60;display:grid;gap:10px;justify-items:start}
.fab .it{opacity:0;visibility:hidden;transform:translateY(14px) scale(.9);transition:.35s}.fab.open .it{opacity:1;visibility:visible;transform:none}
.fab.open .it:nth-child(3){transition-delay:.05s}.fab.open .it:nth-child(2){transition-delay:.1s}.fab.open .it:nth-child(1){transition-delay:.15s}
.fab .main{padding:12px 22px;animation:ring 2.6s infinite}@keyframes ring{0%{box-shadow:0 0 0 0 rgba(236,138,92,.5)}70%,100%{box-shadow:0 0 0 18px rgba(236,138,92,0)}}
#toTop{position:fixed;right:16px;bottom:16px;z-index:60;width:48px;height:48px;padding:0;font-size:1.2rem;opacity:0;visibility:hidden;transform:translateY(20px);transition:.4s}
#toTop.show{opacity:1;visibility:visible;transform:none}
.flinks{display:flex;flex-wrap:wrap;gap:8px 22px;justify-content:center;margin:0 0 16px}.flinks a{color:var(--ink);text-decoration:none;opacity:.85;transition:.3s}.flinks a:hover{color:var(--gold);opacity:1}
.finfo{color:var(--muted);font-size:.9rem;margin:0 0 14px}
.sec2{max-width:1100px;margin:70px auto 0;padding:0 18px}
.feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:16px}
.feat{padding:28px;border-radius:34px;border:1px solid var(--line);background:radial-gradient(circle at 80% 0,rgba(236,138,92,.16),transparent 60%),linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.02));backdrop-filter:blur(22px)}
.num{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:1.5rem;color:#2a1a08;background:linear-gradient(135deg,#f6c77a,#ec8a5c);box-shadow:0 0 34px rgba(236,138,92,.5);margin-bottom:18px}
.feat h3{margin:0 0 6px;font-size:1.3rem}.feat p{margin:0;color:var(--muted)}
footer.bf{margin-top:90px;padding:56px 18px 44px;text-align:center;border-top:1px solid var(--line);background:linear-gradient(180deg,transparent,rgba(30,60,120,.28))}
.bf .big{font:900 clamp(2.6rem,12vw,7rem)/1 "Arial Black",Impact,system-ui,sans-serif;background:linear-gradient(180deg,#e0b56a 10%,rgba(224,181,106,.12) 95%);-webkit-background-clip:text;background-clip:text;color:transparent}
.bf .tag{font-family:monospace;letter-spacing:.5em;color:var(--muted);margin:14px 0 28px}.bf small{color:var(--muted)}
details{border-bottom:1px solid var(--line);padding:12px 0}details:last-child{border:0}summary{cursor:pointer;font-weight:700}details p{color:var(--muted);margin:8px 0 0}
.hero{display:grid;grid-template-columns:1fr 1fr;gap:22px;align-items:center;margin-bottom:34px}
@media(max-width:760px){.hero{grid-template-columns:1fr}}
.hero h2{font-size:clamp(1.9rem,6vw,3.2rem);line-height:1.25;margin:0 0 10px;font-family:Lalezar,Vazirmatn,sans-serif;font-weight:400}
.hero p{color:var(--muted);margin:0 0 20px}.hero .acts{display:flex;gap:10px;flex-wrap:wrap}
.hs{position:relative;aspect-ratio:4/3;border-radius:34px;overflow:hidden;border:1px solid var(--line);box-shadow:0 24px 60px rgba(0,0,0,.45)}
.sl{position:absolute;inset:0;opacity:0;transform:scale(1.06);transition:opacity .9s,transform 1.4s;color:inherit;text-decoration:none}.sl.on{opacity:1;transform:none}
.sl img{width:100%;height:100%;object-fit:cover}.cap2{position:absolute;inset:auto 0 0;padding:34px 20px 16px;background:linear-gradient(transparent,rgba(5,8,15,.85))}.cap2 h3{margin:0}
.dots{position:absolute;top:14px;right:16px;display:flex;gap:6px;z-index:2}.dots i{width:8px;height:8px;border-radius:50%;background:rgba(255,255,255,.4);cursor:pointer;transition:.4s}.dots i.on{width:24px;border-radius:8px;background:#f6c77a}
.sech{display:flex;justify-content:space-between;align-items:baseline;margin:34px 0 14px}.sech h2{margin:0;font-size:1.5rem}
.cats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px}
.cat{padding:20px 12px;text-align:center;border-radius:28px;border:1px solid var(--line);cursor:pointer;color:var(--ink);font:inherit;background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.02))}
.cat b{display:block;font-size:1.1rem}.cat small{color:var(--muted)}.cat:hover{border-color:var(--gold);transform:translateY(-5px)}
.strip{display:flex;gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 14px;scrollbar-width:none}.strip::-webkit-scrollbar{display:none}
.mini{flex:none;width:170px;scroll-snap-align:start;border-radius:26px;overflow:hidden;border:1px solid var(--line);color:inherit;text-decoration:none;background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.02));transition:.4s}
.mini:hover{transform:translateY(-6px);border-color:var(--gold)}.mini img{width:100%;aspect-ratio:1;object-fit:cover;display:block}.mini div{padding:10px 12px}.mini small{color:var(--gold)}.mini b{display:block;font-size:.9rem;color:var(--gold2)}
.marq{overflow:hidden;direction:ltr;margin:60px 0 0;padding:16px 0;border-block:1px solid var(--line);-webkit-mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.marq div{display:flex;gap:46px;width:max-content;animation:mq 28s linear infinite}.marq span{font:700 1.5rem Vazirmatn,sans-serif;color:var(--muted);letter-spacing:.08em;white-space:nowrap}.marq span:nth-child(even){color:var(--gold)}
@keyframes mq{to{transform:translateX(-50%)}}
.stats2{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;text-align:center}
.st2{padding:26px 10px;border-radius:30px;border:1px solid var(--line);background:linear-gradient(160deg,rgba(255,255,255,.1),rgba(255,255,255,.02))}.st2 b{display:block;font-size:2.2rem;color:var(--gold2)}.st2 span{color:var(--muted)}
.heart{position:absolute;top:12px;left:12px;z-index:3;width:38px;height:38px;padding:0;border-radius:50%;font-size:1.1rem;color:rgba(255,255,255,.55)}
.heart.on{color:#ff6b8a;text-shadow:0 0 14px rgba(255,107,138,.9)}`;
  document.head.appendChild(st);
  if (store) document.body.classList.add("store");
  if (!document.querySelector('meta[name=description]')) { const m = document.createElement("meta"); m.name = "description"; m.content = "فروشگاه آنلاین ساعت بابایی؛ خرید ساعت با فیلتر برند و قیمت، ثبت سفارش ساده و پیگیری آنلاین."; document.head.appendChild(m); }

  // نوار پیشرفت اسکرول + دکمه‌ی بالا
  const pg = document.createElement("div"); pg.id = "prog";
  const up = document.createElement("button"); up.id = "toTop"; up.textContent = "↑"; up.setAttribute("aria-label", "بالا");
  document.body.append(pg, up); up.onclick = () => scrollTo({top: 0, behavior: "smooth"});
  addEventListener("scroll", () => { const h = document.documentElement; pg.style.transform = `scaleX(${scrollY / Math.max(1, h.scrollHeight - innerHeight)})`; up.classList.toggle("show", scrollY > 600); }, {passive: true});

  // منو
  const PAGES = [["./", "فروشگاه"], ["about.html", "درباره‌ی ما"], ["contact.html", "تماس با ما"], ["faq.html", "سوالات متداول"], ["rules.html", "قوانین و حریم خصوصی"]];
  const menu = document.createElement("div"); menu.className = "menu";
  menu.innerHTML = `<button class="ghost" id="menuBtn" aria-label="منو">☰</button><div class="mpop" id="mpop">${PAGES.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}${store ? '<button id="wishBtn"></button>' : ""}</div>`;
  const hdr = document.querySelector("header"), wrap = $("acctBtn") && $("acctBtn").parentElement;
  if (hdr) (wrap || hdr).appendChild(menu);
  $("menuBtn").onclick = e => { e.stopPropagation(); $("mpop").classList.toggle("open"); };
  document.addEventListener("click", () => $("mpop").classList.remove("open"));

  // دکمه‌ی ارتباط شناور
  const C = [];
  if (I.phone) C.push(`<a class="btn it" href="tel:${I.phone}">تماس</a>`);
  if (I.whatsapp) C.push(`<a class="btn it" target="_blank" rel="noopener" href="https://wa.me/${I.whatsapp}">واتساپ</a>`);
  if (I.telegram) C.push(`<a class="btn it" target="_blank" rel="noopener" href="https://t.me/${I.telegram}">تلگرام</a>`);
  if (C.length) {
    const f = document.createElement("div"); f.className = "fab"; f.innerHTML = C.join("") + '<button class="main pri">ارتباط با ما</button>';
    f.querySelector(".main").onclick = e => { e.stopPropagation(); f.classList.toggle("open"); }; document.body.appendChild(f);
  }

  // فوتر
  const yr = new Date().toLocaleDateString("fa-IR", {year: "numeric"});
  const links = `<div class="flinks">${PAGES.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>`
    + (I.phone || I.address ? `<p class="finfo">${I.phone ? "تلفن: " + I.phone : ""}${I.phone && I.address ? " · " : ""}${I.address || ""}</p>` : "");
  let ft = document.querySelector("footer.bf");
  if (ft) ft.querySelector("small").insertAdjacentHTML("beforebegin", links);
  else document.body.insertAdjacentHTML("beforeend", `<footer class="bf"><div class="big">BABAEI WATCH</div><div class="tag">Timeless Elegance</div>${links}<small>© ${yr} — تمامی حقوق برای ساعت بابایی محفوظ است.</small></footer>`);

  if (!store) return;
  // ---------- فقط صفحه‌ی اصلی ----------
  const main = document.querySelector("main");
  const home = document.createElement("div");
  home.innerHTML = `<section class="hero"><div><h2>ساعتی که به تو می‌آید</h2><p>مجموعه‌ای از ساعت‌های برگزیده؛ با خرید ساده، هماهنگی تلفنی و پیگیری آنلاین سفارش.</p>
  <div class="acts"><a class="btn pri" href="#grid">دیدن ساعت‌ها</a><a class="btn" href="#track">پیگیری سفارش</a></div></div><div class="hs" id="hs" hidden></div></section>
  <div id="catsBox"></div><div id="newBox"></div><div class="sech"><h2>همه‌ی ساعت‌ها</h2></div>`;
  main.prepend(home);

  const W = () => { try { return JSON.parse(localStorage.getItem("wish") || "[]"); } catch (e) { return []; } };
  const setW = a => { try { localStorage.setItem("wish", JSON.stringify(a)); } catch (e) {} };
  const updW = () => $("wishBtn").textContent = "علاقه‌مندی‌ها (" + fa(W().length) + ")";
  updW();
  const hearts = () => grid.querySelectorAll(".card").forEach(c => {
    if (c.querySelector(".heart")) return;
    const m = /id=(\d+)/.exec(c.getAttribute("onclick") || ""); if (!m) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "heart" + (W().includes(+m[1]) ? " on" : "");
    b.dataset.w = m[1]; b.textContent = "♥"; b.setAttribute("aria-label", "علاقه‌مندی"); c.appendChild(b);
  });
  new MutationObserver(hearts).observe(grid, {childList: true}); hearts();
  grid.addEventListener("click", e => {
    if (!e.target.classList.contains("heart")) return; e.stopPropagation();
    const id = +e.target.dataset.w, a = W(), i = a.indexOf(id); i < 0 ? a.push(id) : a.splice(i, 1);
    setW(a); e.target.classList.toggle("on"); updW();
  }, true);
  const wd = document.createElement("dialog"); wd.innerHTML = '<button class="ghost" style="float:left;padding:4px 12px" id="wx">✕</button><h2 style="margin:0 0 10px">علاقه‌مندی‌ها</h2><div id="wl" style="clear:both"></div>';
  document.body.appendChild(wd); $("wx").onclick = () => wd.close();
  $("wishBtn").onclick = () => {
    const l = products.filter(p => W().includes(p.id));
    $("wl").innerHTML = l.length ? l.map(p => `<a class="line" href="product.html?id=${p.id}" style="color:inherit;text-decoration:none"><span>${esc(p.name)}</span><b>${toman(p.price)}</b></a>`).join("") : '<p class="msg" style="animation:none">هنوز ساعتی را به علاقه‌مندی‌ها اضافه نکرده‌ای. روی ♥ کارت‌ها بزن.</p>';
    wd.showModal();
  };

  let tries = 0;
  const t = setInterval(() => {
    if (++tries > 60) clearInterval(t);
    if (typeof products === "undefined" || !products.length) return;
    clearInterval(t); fill();
  }, 300);

  function fill() {
    const withImg = products.filter(p => p.image_url).slice(0, 4);
    if (withImg.length) {
      const hs = $("hs"); hs.hidden = false;
      hs.innerHTML = withImg.map((p, i) => `<a class="sl${i ? "" : " on"}" href="product.html?id=${p.id}"><img src="${img(p.image_url)}" alt="${esc(p.name)}">
      <div class="cap2"><span class="brand">${esc(p.brand)}</span><h3>${esc(p.name)}</h3><b style="color:var(--gold2)">${toman(p.price)}</b></div></a>`).join("")
        + `<div class="dots">${withImg.map((_, i) => `<i class="${i ? "" : "on"}"></i>`).join("")}</div>`;
      const sl = [...hs.querySelectorAll(".sl")], ds = [...hs.querySelectorAll(".dots i")]; let k = 0;
      const go = n => { sl[k].classList.remove("on"); ds[k].classList.remove("on"); k = n; sl[k].classList.add("on"); ds[k].classList.add("on"); };
      ds.forEach((d, i) => d.onclick = () => go(i)); setInterval(() => go((k + 1) % sl.length), 5000);
    }
    const cats = [["مردانه", "gender"], ["زنانه", "gender"], ["یونیسکس", "gender"], ["اتوماتیک", "movement"], ["کوارتز", "movement"], ["کوکی", "movement"], ["هوشمند", "movement"]]
      .map(([v, k]) => [v, k, products.filter(p => p[k] === v).length]).filter(x => x[2]);
    if (cats.length) {
      $("catsBox").innerHTML = `<div class="sech"><h2>دسته‌بندی</h2></div><div class="cats">${cats.map(([v, k, n]) => `<button class="cat" data-v="${v}" data-k="${k}"><b>${v}</b><small>${fa(n)} ساعت</small></button>`).join("")}</div>`;
      $("catsBox").onclick = e => {
        const b = e.target.closest(".cat"); if (!b) return;
        ["gSel", "mSel"].forEach(id => $(id) && ($(id).value = "")); const s = $(b.dataset.k === "gender" ? "gSel" : "mSel");
        if (s) { s.value = b.dataset.v; render(); } grid.scrollIntoView({behavior: "smooth"});
      };
    }
    $("newBox").innerHTML = `<div class="sech"><h2>جدیدترین ساعت‌ها</h2></div><div class="strip">${products.slice(0, 8).map(p => `<a class="mini" href="product.html?id=${p.id}">
      <img src="${img(p.image_url)}" alt="${esc(p.name)}" loading="lazy"><div><small>${esc(p.brand)}</small><div>${esc(p.name)}</div><b>${toman(p.price)}</b></div></a>`).join("")}</div>`;
    const brands = [...new Set(products.map(p => p.brand).filter(Boolean))];
    const nums = document.createElement("section"); nums.className = "sec2";
    nums.innerHTML = `<div class="stats2">${[[products.length, "ساعت در فروشگاه"], [brands.length, "برند"], [products.filter(p => p.stock > 0).length, "آماده‌ی ارسال"]]
      .map(([n, l]) => `<div class="st2"><b data-n="${n}">۰</b><span>${l}</span></div>`).join("")}</div>`;
    main.insertAdjacentElement("afterend", nums);
    if (brands.length) {
      let arr = brands; while (arr.length < 8) arr = arr.concat(brands);
      const mq = document.createElement("div"); mq.className = "marq";
      mq.innerHTML = `<div>${arr.concat(arr).map(b => `<span>${esc(b)}</span>`).join("")}</div>`;
      main.insertAdjacentElement("afterend", mq);
    }
    const io = new IntersectionObserver(es => es.forEach(en => {
      if (!en.isIntersecting) return; io.unobserve(en.target);
      const b = en.target, n = +b.dataset.n, t0 = performance.now();
      const step = t => { const p = Math.min(1, (t - t0) / 1400); b.textContent = fa(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), {threshold: .4});
    nums.querySelectorAll("b").forEach(b => io.observe(b));
  }
})();
