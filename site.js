// امکانات مشترک: منو، فوتر، دکمه‌ی ارتباط، نوار پیشرفت، و بخش‌های غنی‌ترِ صفحه‌ی اصلی
(function () {
  if (!window.PERF) {
    const n = navigator, c = n.connection || {}, q = location.search;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let low = rm || !!c.saveData || (n.hardwareConcurrency && n.hardwareConcurrency <= 4) || (n.deviceMemory && n.deviceMemory <= 2);
    try { const t = +localStorage.getItem("perfLowAt2"); if (t && Date.now() - t < 2592e5) low = true; } catch (e) {}
    if (/[?&]full=1/.test(q)) { low = false; try { localStorage.removeItem("perfLowAt2"); } catch (e) {} }
    if (/[?&]lite=1/.test(q)) low = true;
    window.PERF = {low, rm};
    document.documentElement.classList.add(low ? "perf-low" : "perf-high"); if (rm) document.documentElement.classList.add("rm");
  }
  const PERF = window.PERF;
  const $ = id => document.getElementById(id), I = typeof INFO !== "undefined" ? INFO : {};
  const fa = n => Number(n).toLocaleString("fa-IR");
  // نمایش قیمت: اگر تخفیف دارد، درصد + قیمت اصلیِ خط‌خورده (قرمز) + قیمت جدید
  window.priceHTML = (p, tag = "strong") => {
    const o = +p.old_price, n = +p.price;
    if (!(o > n)) return `<${tag}>${toman(n)}</${tag}>`;
    const pc = Math.max(1, Math.round((o - n) / o * 100));
    return `<span class="pr"><span class="pl"><span class="dsc">٪${fa(pc)} تخفیف</span><del>${toman(o)}</del></span><${tag}>${toman(n)}</${tag}></span>`;
  };
  const grid = $("grid"), store = !!grid;
  const lk = document.createElement("link"); lk.rel = "stylesheet"; lk.href = "https://fonts.googleapis.com/css2?family=Lalezar&display=swap"; document.head.appendChild(lk);
  const st = document.createElement("style");
  st.textContent = `
html{scroll-behavior:smooth}#grid,#track,#secs{scroll-margin-top:96px}
header{padding:8px 16px}
header h1{font-family:Lalezar,Vazirmatn,sans-serif;font-weight:400;font-size:clamp(1.05rem,4.4vw,1.4rem);white-space:nowrap}
header button{padding:7px 14px;font-size:.9rem}
#drw .dh{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;padding:0 6px}
#drw .dh b{font-family:Lalezar,Vazirmatn,sans-serif;font-weight:400;font-size:1.35rem;color:var(--gold2)}
#drw a,#drw .di{display:block;width:100%;text-align:right;padding:14px 18px;border-radius:20px;color:var(--ink);text-decoration:none;font:inherit;background:none;border:0;box-shadow:none;backdrop-filter:none;cursor:pointer;opacity:0;transform:translateX(-24px)}
#drw .di::after{display:none}
#drw.open a,#drw.open .di{opacity:1;transform:none;transition:opacity .5s,transform .5s,background .3s;transition-delay:calc(var(--i)*.06s + .15s)}
#drw a:hover,#drw .di:hover{background:rgba(255,255,255,.1)}#drw a.cur{color:var(--gold);background:rgba(224,181,106,.12)}
header h1 span{background:linear-gradient(90deg,#e0b56a,#f8e1ad,#e0b56a);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 3s linear infinite}
.btn{display:inline-block;padding:10px 22px;border-radius:999px;color:var(--ink);text-decoration:none;border:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.2),rgba(255,255,255,.06));backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);box-shadow:inset 0 1px 1px rgba(255,255,255,.35),0 8px 24px rgba(0,0,0,.25);transition:.35s cubic-bezier(.3,1.4,.5,1)}
.btn:hover{transform:translateY(-3px) scale(1.03)}.btn.pri{background:linear-gradient(135deg,rgba(246,199,122,.55),rgba(236,138,92,.25));border-color:rgba(246,199,122,.5)}
#prog{position:fixed;top:0;left:0;right:0;height:3px;z-index:300;transform-origin:right;transform:scaleX(0);background:linear-gradient(90deg,#f6c77a,#ec8a5c)}
.fab{position:fixed;left:16px;bottom:16px;z-index:60;display:grid;gap:10px;justify-items:start}
.fab .it{opacity:0;visibility:hidden;transform:translateY(14px) scale(.9);transition:.35s}.fab.open .it{opacity:1;visibility:visible;transform:none}
.fab.open .it:nth-child(3){transition-delay:.05s}.fab.open .it:nth-child(2){transition-delay:.1s}.fab.open .it:nth-child(1){transition-delay:.15s}
.fab .main{padding:12px 22px;overflow:visible}.fab .main::before{content:"";position:absolute;inset:0;border-radius:999px;border:2px solid rgba(236,138,92,.7);pointer-events:none;animation:ringx 2.6s ease-out infinite}@keyframes ringx{from{transform:scale(1);opacity:.8}to{transform:scale(1.35,1.8);opacity:0}}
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
.heart.on{color:#ff6b8a;text-shadow:0 0 14px rgba(255,107,138,.9)}
.mini a{display:block;color:inherit;text-decoration:none}.mini .madd{margin:0 12px 12px;width:calc(100% - 24px);padding:6px 10px;font-size:.85rem}.mini .out{display:block;padding:0 12px 12px}
.rowsec{animation:rise .8s backwards}.sech .all{padding:5px 16px;font-size:.85rem}
.mini{position:relative}
.soldtag{position:absolute;top:12px;right:12px;z-index:3;padding:4px 12px;border-radius:999px;background:rgba(255,90,90,.92);color:#fff;font-size:.78rem;font-weight:700;box-shadow:0 4px 14px rgba(0,0,0,.35)}
.soldtag.low{background:rgba(246,170,80,.95);color:#2a1a08}
.card.sold img,.mini.sold img{filter:grayscale(1) brightness(.55)}
#toast{position:fixed;bottom:90px;left:50%;transform:translate(-50%,20px);z-index:500;padding:10px 20px;border-radius:999px;background:rgba(14,19,32,.92);border:1px solid var(--line);opacity:0;visibility:hidden;transition:.4s}
#toast.show{opacity:1;visibility:visible;transform:translate(-50%,0)}
.brand{display:flex;align-items:center;gap:10px;min-width:0}
.hclk{display:grid;line-height:1.3;text-align:center;padding-inline-start:10px;border-inline-start:1px solid var(--line)}
.hclk b{font-size:.84rem;min-width:3.9em;color:var(--gold2);font-weight:700;letter-spacing:.02em}
.hclk small{font-size:.63rem;color:var(--muted);white-space:nowrap}
.marq div{will-change:transform}
.ic{width:20px;height:20px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex:none}
header button::after{display:none}
#acctBtn{padding:6px 12px;font-size:.8rem;white-space:nowrap}
#fltBtn{display:inline-flex;align-items:center;gap:6px;font-size:.8rem}#menuBtn{padding:7px 11px}
#fcnt{position:absolute;top:3px;left:3px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:var(--gold);color:#2a1a08;font-size:.62rem;line-height:16px;text-align:center;font-weight:700}
@media(max-width:640px){
 header{padding:7px 12px;gap:8px}
 .brand{flex-direction:column;align-items:flex-start;gap:0}
 .hclk{display:flex;gap:8px;align-items:baseline;border:0;padding:0}.hclk b{min-width:0;font-size:.72rem}.hclk small{font-size:.62rem}
 header h1{font-size:1rem}
 header button{width:38px;height:38px;padding:0;display:flex;align-items:center;justify-content:center;font-size:0}
 #fltBtn .lb{display:none}
 header #acctBtn,header #cartBtn,header #fltBtn,header #menuBtn{font-size:0;padding:0;width:38px;height:38px;overflow:visible;white-space:nowrap}
 #fcnt{top:-4px;left:-4px}
 #acctBtn::before,#cartBtn::before{content:"";width:20px;height:20px;background:center/contain no-repeat}
 #acctBtn::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23eef2f7' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='12' cy='8' r='4'/%3E%3Cpath d='M4 21c0-4 4-6 8-6s8 2 8 6'/%3E%3C/svg%3E")}
 #cartBtn::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23eef2f7' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 8h14l-1 12H6L5 8z'/%3E%3Cpath d='M9 8V6a3 3 0 0 1 6 0v2'/%3E%3C/svg%3E")}
 #cartBtn #count{position:absolute;top:-4px;left:-4px;min-width:16px;height:16px;padding:0 3px;border-radius:8px;background:#0b0f1a;border:1px solid var(--gold);color:var(--gold2);font-size:.62rem;line-height:14px;text-align:center;font-weight:700}
}
#fpn .fbar{margin:0;padding:0;background:none;border:0;box-shadow:none;animation:none;backdrop-filter:none;-webkit-backdrop-filter:none}
.fph{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}.fph b{font-size:1.1rem}.fpf{display:flex;gap:10px;margin-top:14px}.fpf button{flex:1}
.chips{position:relative}.chips button{position:relative;z-index:1}
.chips button.on{background:none;border-color:transparent;box-shadow:none}
.chips .ind{position:absolute;top:2px;bottom:6px;left:0;width:0;border-radius:999px;pointer-events:none;z-index:0;background:linear-gradient(135deg,rgba(246,199,122,.65),rgba(236,138,92,.25));border:1px solid var(--gold);box-shadow:0 0 18px rgba(224,181,106,.35);transition:transform .5s cubic-bezier(.3,1.5,.5,1),width .5s cubic-bezier(.3,1.5,.5,1),opacity .3s}
button,.btn,.cat,input,select,textarea{backdrop-filter:none;-webkit-backdrop-filter:none}
button,.btn,.cat{transition:transform .55s cubic-bezier(.34,1.7,.5,1),border-color .3s,background .3s}
header button:hover{transform:none}
button:active,.btn:active,.cat:active,header button:active{transform:scale(1.07,.88);transition:transform .12s ease-out}
/* ===== نسخه‌ی روان‌تر: همه‌ی افکت‌ها هست، ولی با روش سبک‌تر ===== */
header{z-index:450;background:rgba(12,17,30,.7)}
body::before,body::after{filter:none!important}
.card,.mini,.cat,.st2,.feat,.panel,.stat,.fbar,.btn,.fab .it,.hs{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
#dov,#fov{position:fixed;left:0;right:0;bottom:0;top:var(--hb,70px);z-index:398;opacity:0;visibility:hidden;background:rgba(5,8,15,.5);transition:opacity .3s,visibility 0s .3s}
#dov.open,#fov.open{opacity:1;visibility:visible;transition:opacity .3s}
#drw,#fpn{position:fixed;z-index:405;opacity:0;visibility:hidden;transform:scale(.35);transform-origin:var(--ox,40px) var(--oy,0);transition:transform .5s cubic-bezier(.2,.9,.3,1.08),opacity .22s,visibility 0s .5s;background:linear-gradient(160deg,rgba(28,37,60,.97),rgba(14,19,32,.98));border:1px solid var(--line);box-shadow:0 30px 80px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.12);border-radius:30px;overflow:auto}
#drw.open,#fpn.open{opacity:1;visibility:visible;transform:none;transition:transform .5s cubic-bezier(.2,.9,.3,1.08),opacity .22s}
#drw{left:12px;bottom:12px;width:min(84vw,330px);padding:16px 12px;display:flex;flex-direction:column;gap:6px}
#fpn{left:12px;right:12px;margin:0 auto;max-width:560px;padding:16px;max-height:calc(100vh - var(--hb,70px) - 24px)}
.perf-low #drw,.perf-low #fpn{transform:none;transition:opacity .2s,visibility 0s .2s}.perf-low #drw.open,.perf-low #fpn.open{transition:opacity .2s}
html.po-d header h1 span,html.po-f header h1 span{animation-play-state:paused}
.ticks i{position:relative;width:2px;height:10px;border-radius:2px;background:rgba(255,255,255,.16)}
.ticks i::after{content:"";position:absolute;inset:0;border-radius:2px;background:linear-gradient(#f8e1ad,#e0b56a);box-shadow:0 0 8px rgba(224,181,106,.55);opacity:0;transition:opacity .5s;transition-delay:calc(var(--k)*16ms)}
.ticks.on i::after{opacity:1}.perf-low .ticks i::after{transition:none;box-shadow:none}
.pr{display:grid;gap:1px;line-height:1.35}.pr .pl{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dsc{display:inline-block;padding:1px 8px;border-radius:999px;background:linear-gradient(135deg,#ff6b6b,#e04a4a);color:#fff;font-size:.7rem;font-weight:700;box-shadow:0 2px 10px rgba(224,74,74,.4)}
.pr del{color:var(--muted);font-size:.78rem;text-decoration:line-through;text-decoration-color:#ff4d4d;text-decoration-thickness:2px}
.price .pr del{font-size:1rem}.price .dsc{font-size:.85rem;padding:2px 12px}.cap2 b{color:var(--gold2)}
html.perf-low{scroll-behavior:auto}
.perf-low body::before,.perf-low body::after{display:none}
.perf-low *,.perf-low *::before,.perf-low *::after{backdrop-filter:none!important;-webkit-backdrop-filter:none!important}
.perf-low header,.perf-low #drw{background:rgba(14,19,32,.96)}
.perf-low .card,.perf-low .mini,.perf-low .panel,.perf-low .feat,.perf-low .fbar,.perf-low .cat,.perf-low .st2,.perf-low .stat,.perf-low dialog,.perf-low .btn{background:rgba(26,34,52,.96)}
.perf-low .card::before,.perf-low .card::after,.perf-low .mini::after{display:none}
.perf-low .card,.perf-low .rowsec,.perf-low .panel,.perf-low .feat,.perf-low header,.perf-low .fbar,.perf-low header h1 span,.perf-low .fab .main::before{animation:none}
.perf-low .ticks i{transition:none}.perf-low .ticks.on i{box-shadow:none}
.ticks{max-width:1100px;margin:54px auto 0;padding:0 18px;display:flex;justify-content:space-between;align-items:flex-end;direction:ltr;height:28px}
.ticks i:nth-child(5n+1){height:20px}.ticks i:nth-child(10n+1){height:28px}
.ticks+.sec2{margin-top:30px}
.perf-high .card.tilting,.perf-high .mini.tilting{transform:perspective(800px) rotateX(var(--rx)) rotateY(var(--ry)) translateY(-8px) scale(1.02);transition:transform .12s linear,box-shadow .4s,border-color .4s}
.perf-high .card.tilting::before{transform:none!important;background:radial-gradient(circle at var(--mx) var(--my),rgba(255,255,255,.28),transparent 46%)}
.perf-high .mini::before{content:"";position:absolute;inset:0;z-index:2;pointer-events:none;border-radius:inherit}
.perf-high .mini.tilting::before{background:radial-gradient(circle at var(--mx) var(--my),rgba(255,255,255,.26),transparent 46%)}
.perf-high .card::after,.perf-high .mini::after,.perf-high .gal::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1.5px;pointer-events:none;z-index:4;opacity:0;transition:opacity .4s;
background:conic-gradient(from var(--ang,0deg),#8a6a35,#f8e1ad,#b08446,#f3d79a,#8a6a35);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.perf-high .tilting::after,.perf-high .card:hover::after{opacity:.9}`;
  document.head.appendChild(st);
  if (store) document.body.classList.add("store");
  if (!document.querySelector('meta[name=description]')) { const m = document.createElement("meta"); m.name = "description"; m.content = "فروشگاه آنلاین ساعت بابایی؛ خرید ساعت با فیلتر برند و قیمت، ثبت سفارش ساده و پیگیری آنلاین."; document.head.appendChild(m); }

  // نوار پیشرفت اسکرول + دکمه‌ی بالا
  const pg = document.createElement("div"); pg.id = "prog";
  const up = document.createElement("button"); up.id = "toTop"; up.textContent = "↑"; up.setAttribute("aria-label", "بالا");
  document.body.append(pg, up); up.onclick = () => scrollTo({top: 0, behavior: "smooth"});
  let sTick = false;
  addEventListener("scroll", () => {
    if (sTick) return; sTick = true;
    requestAnimationFrame(() => { sTick = false; const h = document.documentElement; pg.style.transform = `scaleX(${scrollY / Math.max(1, h.scrollHeight - innerHeight)})`; up.classList.toggle("show", scrollY > 600); });
  }, {passive: true});

  // منوی کشویی عمودی
  const PAGES = [["./", "فروشگاه"], ["about.html", "درباره‌ی ما"], ["contact.html", "تماس با ما"], ["faq.html", "سوالات متداول"], ["rules.html", "قوانین و حریم خصوصی"]];
  const cur = location.pathname.split("/").pop();
  const isCur = h => h === "./" ? (cur === "" || cur === "index.html") : cur === h;
  const ov = document.createElement("div"); ov.id = "dov";
  const dr = document.createElement("nav"); dr.id = "drw"; dr.setAttribute("aria-label", "منو");
  dr.innerHTML = '<div class="dh"><b>ساعت بابایی</b><button class="ghost" id="dX" style="padding:4px 12px" aria-label="بستن">✕</button></div>'
    + (store ? '<button class="di" id="dAcct" style="--i:1"></button><button class="di" id="wishBtn" style="--i:2"></button>' : "")
    + PAGES.map(([h, t], i) => `<a href="${h}" class="${isCur(h) ? "cur" : ""}" style="--i:${i + 3}">${t}</a>`).join("");
  document.body.append(ov, dr);
  const mb = document.createElement("button"); mb.className = "ghost"; mb.id = "menuBtn"; mb.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>'; mb.setAttribute("aria-label", "منو");
  const hdr = document.querySelector("header"), wrap = $("acctBtn") && $("acctBtn").parentElement;
  let hw = wrap;
  if (hdr && !hw) { hw = document.createElement("div"); hw.className = "hw"; hw.style.cssText = "display:flex;gap:8px;align-items:center"; hdr.appendChild(hw); if ($("cartBtn")) hw.appendChild($("cartBtn")); }
  if (hw) hw.appendChild(mb);
  if ($("cartBtn")) $("cartBtn").setAttribute("aria-label", "سبد خرید");
  if ($("acctBtn")) $("acctBtn").setAttribute("aria-label", "ورود / پنل کاربری");
  const h1 = hdr && hdr.querySelector("h1");
  if (h1) {
    const brand = document.createElement("div"); brand.className = "brand"; hdr.insertBefore(brand, h1);
    const clk = document.createElement("div"); clk.className = "hclk"; clk.setAttribute("aria-label", "ساعت و تاریخ امروز"); clk.innerHTML = "<b></b><small></small>";
    brand.append(h1, clk);
    const tF = new Intl.DateTimeFormat("fa-IR", {hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false});
    const dF = new Intl.DateTimeFormat("fa-IR", {day: "numeric", month: "long", year: "numeric"});
    const tb = clk.firstChild, ds = clk.lastChild; let lt = "", ld = "";
    const tick = () => {
      if (document.hidden) return; const n = new Date(), t = tF.format(n), d = dF.format(n);
      if (t !== lt) { lt = t; tb.textContent = t; } if (d !== ld) { ld = d; ds.textContent = d; }
    };
    tick(); setInterval(tick, 500);
  }
  const set = o => {
    if (o) {
      const hb = hdr.getBoundingClientRect().bottom; document.documentElement.style.setProperty("--hb", hb + "px"); dr.style.top = hb + 10 + "px";
      const r = mb.getBoundingClientRect(); dr.style.setProperty("--ox", r.left + r.width / 2 - dr.offsetLeft + "px"); dr.style.setProperty("--oy", r.top + r.height / 2 - dr.offsetTop + "px");
    }
    document.documentElement.classList.toggle("po-d", o);
    ov.classList.toggle("open", o); dr.classList.toggle("open", o); if (o && $("dAcct")) { const t = $("acctBtn") ? $("acctBtn").textContent : "ورود"; $("dAcct").textContent = t === "ورود" ? "ورود / ثبت‌نام" : t; } };
  mb.onclick = () => set(!dr.classList.contains("open")); ov.onclick = $("dX").onclick = () => set(false);
  addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  if ($("dAcct")) $("dAcct").onclick = () => { set(false); $("acctBtn").click(); };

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

  // جداکننده‌های درجه‌ای
  const mkTicks = () => { const d = document.createElement("div"); d.className = "ticks"; d.setAttribute("aria-hidden", "true");
    d.innerHTML = Array.from({length: innerWidth < 500 ? 41 : 61}, (_, i) => `<i style="--k:${i}"></i>`).join(""); return d; };
  document.querySelectorAll(".sec2").forEach(x => x.before(mkTicks()));
  const f2 = document.querySelector("footer.bf"); if (f2) f2.before(mkTicks());
  const tio = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("on"); tio.unobserve(e.target); } }), {threshold: .6});
  document.querySelectorAll(".ticks").forEach(t => tio.observe(t));

  // براقی و کج شدن کارت‌ها (فقط دستگاه‌های قوی)
  let fxEl = null, fxRaf = 0, fxE = null;
  const fxReset = () => { if (fxEl) { fxEl.classList.remove("tilting"); fxEl = null; } };
  document.addEventListener("pointermove", e => {
    if (PERF.low || PERF.rm) return;
    const el = e.target.closest && e.target.closest(".card,.mini,.gal");
    if (el !== fxEl) fxReset();
    if (!el) return; fxEl = el; fxE = e;
    if (fxRaf) return;
    fxRaf = requestAnimationFrame(() => {
      fxRaf = 0; if (!fxEl) return;
      const r = fxEl.getBoundingClientRect(), x = (fxE.clientX - r.left) / r.width, y = (fxE.clientY - r.top) / r.height;
      fxEl.classList.add("tilting");
      fxEl.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); fxEl.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      fxEl.style.setProperty("--rx", ((.5 - y) * 10).toFixed(2) + "deg"); fxEl.style.setProperty("--ry", ((x - .5) * 12).toFixed(2) + "deg");
      fxEl.style.setProperty("--ang", Math.round(x * 360) + "deg");
    });
  }, {passive: true});
  ["pointerup", "pointercancel"].forEach(ev => document.addEventListener(ev, fxReset));
  document.documentElement.addEventListener("pointerleave", fxReset);


  if (!store) return;
  // ---------- فقط صفحه‌ی اصلی ----------
  const main = document.querySelector("main");
  const home = document.createElement("div");
  home.innerHTML = `<section class="hero"><div><h2>ساعتی که به تو می‌آید</h2><p>مجموعه‌ای از ساعت‌های برگزیده؛ با خرید ساده، هماهنگی تلفنی و پیگیری آنلاین سفارش.</p>
  <div class="acts"><a class="btn pri" href="#secs">دیدن ساعت‌ها</a><a class="btn" href="#track">پیگیری سفارش</a></div></div><div class="hs" id="hs" hidden></div></section>
  <div id="catsBox"></div>`;
  main.prepend(home);
  const toast = m => { let t = $("toast"); if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.textContent = m; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2400); };
  const capAdd = (id, e, inCart) => {
    const p = products.find(x => x.id == id); if (!p || (cart[id] || 0) < p.stock) return false;
    if (e) { e.stopPropagation(); e.preventDefault(); }
    const m = "فقط " + fa(p.stock) + " عدد از این ساعت موجود است."; if (inCart) orderMsg.textContent = m; else toast(m); return true;
  };
  grid.addEventListener("click", e => { const id = e.target.dataset.add; if (id) capAdd(id, e); }, true);
  $("cartList").addEventListener("click", e => { const id = e.target.dataset.inc; if (id) capAdd(id, e, true); }, true);
  const secs = document.createElement("div"); secs.id = "secs"; secs.innerHTML = '<p class="msg">در حال بارگذاری…</p>';
  const resHead = document.createElement("div"); resHead.className = "sech"; resHead.id = "resHead"; resHead.hidden = true;
  resHead.innerHTML = '<h2>نتایج</h2><button class="ghost all" id="clr">پاک کردن فیلترها</button>';
  grid.before(secs, resHead); grid.hidden = true;
  const clearF = () => {
    $("search").value = ""; $("sortSel").value = "new"; $("gSel").value = ""; $("mSel").value = ""; $("stockOnly").checked = false;
    const mp = $("maxPrice"); mp.value = mp.max; const a = document.querySelector("#chips button"); if (a) a.click(); render();
  };
  function upd() {
    const ch = document.querySelector("#chips button.on"), mp = $("maxPrice");
    const n = [$("search").value.trim(), ch && ch.dataset.b, $("sortSel").value !== "new", $("gSel").value, $("mSel").value, $("stockOnly").checked, mp && +mp.value < +mp.max].filter(Boolean).length, on = n > 0;
    secs.hidden = on; grid.hidden = !on; resHead.hidden = !on;
    const fc = $("fcnt"); if (fc) { fc.hidden = !n; fc.textContent = fa(n); }
  }
  const bar = document.querySelector(".fbar");
  ["input", "change", "click"].forEach(ev => bar.addEventListener(ev, () => setTimeout(upd, 0)));
  $("clr").onclick = () => { clearF(); upd(); secs.scrollIntoView({behavior: "smooth"}); };

  // دکمه‌ی فیلتر در هدر
  const fb = document.createElement("button"); fb.id = "fltBtn"; fb.className = "ghost"; fb.setAttribute("aria-label", "فیلتر و جستجو");
  fb.innerHTML = '<svg class="ic" viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></svg><span class="lb">فیلتر</span><b id="fcnt" hidden></b>';
  hw.prepend(fb);
  const fp = document.createElement("div"); fp.id = "fpn"; fp.setAttribute("role", "dialog"); fp.setAttribute("aria-label", "فیلتر و جستجو");
  fp.innerHTML = '<div class="fph"><b>فیلتر و جستجو</b><button class="ghost" id="fpx" aria-label="بستن">✕</button></div><div id="fpb"></div><div class="fpf"><button class="ghost" id="fpc">پاک کردن</button><button id="fpo">نمایش نتایج</button></div>';
  const fov = document.createElement("div"); fov.id = "fov";
  document.body.append(fov, fp); $("fpb").appendChild(bar);
  // نشانگر شیشه‌ای که بین برندها سُر می‌خوره
  const moveInd = () => {
    const c = $("chips"); if (!c) return;
    let ind = c.querySelector(".ind"); if (!ind) { ind = document.createElement("i"); ind.className = "ind"; c.prepend(ind); }
    const a = c.querySelector("button.on"); if (!a) { ind.style.opacity = 0; return; }
    ind.style.opacity = 1; ind.style.width = a.offsetWidth + "px"; ind.style.transform = `translateX(${a.offsetLeft}px)`;
  };
  new MutationObserver(moveInd).observe($("chips"), {childList: true, attributes: true, subtree: true, attributeFilter: ["class"]});
  const setF = o => {
    if (o) {
      set(false); const hb = hdr.getBoundingClientRect().bottom; document.documentElement.style.setProperty("--hb", hb + "px"); fp.style.top = hb + 10 + "px";
      const b = fb.getBoundingClientRect();
      fp.style.setProperty("--ox", b.left + b.width / 2 - fp.offsetLeft + "px"); fp.style.setProperty("--oy", b.top + b.height / 2 - fp.offsetTop + "px");
    }
    document.documentElement.classList.toggle("po-f", o);
    fp.classList.toggle("open", o); fov.classList.toggle("open", o); if (o) requestAnimationFrame(moveInd);
  };
  fb.onclick = () => setF(!fp.classList.contains("open"));
  $("fpx").onclick = fov.onclick = () => setF(false);
  $("fpc").onclick = () => { clearF(); upd(); moveInd(); };
  $("fpo").onclick = () => { setF(false); upd(); (grid.hidden ? secs : resHead).scrollIntoView({behavior: "smooth"}); };
  addEventListener("keydown", e => { if (e.key === "Escape") setF(false); });
  const mbOpen = mb.onclick; mb.onclick = () => { setF(false); mbOpen(); };
  secs.onclick = e => {
    const a = e.target.closest("[data-add]");
    if (a) { if (capAdd(a.dataset.add)) return; cart[a.dataset.add] = (cart[a.dataset.add] || 0) + 1; save(); a.textContent = "✓ اضافه شد"; setTimeout(() => a.textContent = "افزودن", 1200); return; }
    const b = e.target.closest(".all"); if (!b) return;
    clearF();
    if (b.dataset.k === "brand") { const c = [...document.querySelectorAll("#chips button")].find(x => x.dataset.b === b.dataset.v); if (c) c.click(); }
    else { $(b.dataset.k === "gender" ? "gSel" : "mSel").value = b.dataset.v; render(); }
    upd(); (grid.hidden ? secs : resHead).scrollIntoView({behavior: "smooth"});
  };

  const W = () => { try { return JSON.parse(localStorage.getItem("wish") || "[]"); } catch (e) { return []; } };
  const setW = a => { try { localStorage.setItem("wish", JSON.stringify(a)); } catch (e) {} };
  const updW = () => $("wishBtn").textContent = "علاقه‌مندی‌ها (" + fa(W().length) + ")";
  updW();
  const hearts = () => grid.querySelectorAll(".card").forEach(c => {
    c.querySelectorAll("img").forEach(i => { i.decoding = "async"; });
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
  $("wishBtn").onclick = () => { set(false);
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
      <div class="cap2"><span class="brand">${esc(p.brand)}</span><h3>${esc(p.name)}</h3>${priceHTML(p, "b")}</div></a>`).join("")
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
        if (s) { s.value = b.dataset.v; render(); upd(); } (grid.hidden ? secs : resHead).scrollIntoView({behavior: "smooth"});
      };
    }
    window.buildSecs = () => {
    const bl = [...new Set(products.map(p => p.brand).filter(Boolean))];
    const S = [["جدیدترین ساعت‌ها", products],
      ["تخفیف‌های ویژه", products.filter(p => +p.old_price > +p.price)],
      ["ساعت‌های مردانه", products.filter(p => p.gender === "مردانه"), "gender", "مردانه"],
      ["ساعت‌های زنانه", products.filter(p => p.gender === "زنانه"), "gender", "زنانه"],
      ["ساعت‌های اتوماتیک", products.filter(p => p.movement === "اتوماتیک"), "movement", "اتوماتیک"],
      ["ساعت‌های کوارتز", products.filter(p => p.movement === "کوارتز"), "movement", "کوارتز"],
      ...(products.length > 3 ? [["اقتصادی‌ترین‌ها", [...products].sort((a, b) => a.price - b.price)]] : []),
      ...bl.slice(0, 3).map(b => ["ساعت‌های " + b, products.filter(p => p.brand === b), "brand", b])];
    const mini = p => `<div class="mini${p.stock > 0 ? "" : " sold"}">${p.stock > 0 ? "" : '<span class="soldtag">ناموجود</span>'}<a href="product.html?id=${p.id}"><img src="${img(p.image_url)}" alt="${esc(p.name)}" loading="lazy">
      <div><small>${esc(p.brand)}</small><div>${esc(p.name)}</div>${priceHTML(p, "b")}</div></a>
      ${p.stock > 0 ? `<button class="madd" data-add="${p.id}">افزودن</button>` : '<span class="out">ناموجود</span>'}</div>`;
    secs.innerHTML = S.filter(x => x[1].length).map(([t, a, k, v]) => `<section class="rowsec"><div class="sech"><h2>${t}</h2>
      ${k ? `<button class="ghost all" data-k="${k}" data-v="${esc(v)}">مشاهده‌ی همه</button>` : ""}</div><div class="strip">${a.slice(0, 8).map(mini).join("")}</div></section>`).join("");
    };
    window.buildSecs();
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
