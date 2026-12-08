// صفحه‌ی ورود با ساعت زنده + انیمیشن سبد خرید
(function () {
  const css = `
#intro{position:fixed;inset:0;z-index:100;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer;
background:radial-gradient(circle at 30% 20%,rgba(200,145,63,.35),transparent 55%),radial-gradient(circle at 75% 85%,rgba(30,127,138,.35),transparent 55%),#0b0f1a;transition:opacity .9s ease,visibility .9s}
#intro.hide{opacity:0;visibility:hidden}
#intro .w{width:min(60vw,290px);filter:drop-shadow(0 30px 60px rgba(0,0,0,.6)) drop-shadow(0 0 40px rgba(224,181,106,.25));animation:wIn 1.4s cubic-bezier(.2,.8,.2,1) backwards;transition:transform .9s cubic-bezier(.6,0,.4,1)}
#intro.hide .w{transform:scale(1.7) rotate(8deg)}
@keyframes wIn{from{opacity:0;transform:scale(.5) rotate(-25deg);filter:blur(12px)}}
#intro .t{font:800 clamp(1.7rem,7vw,2.5rem) Vazirmatn,Tahoma,sans-serif;color:#eef2f7;animation:up .8s .8s backwards}
#intro .d{font:400 1rem Vazirmatn,Tahoma,sans-serif;color:#a3aec2;animation:up .8s 1s backwards}
#intro .s{font:400 .8rem Vazirmatn,Tahoma,sans-serif;color:#a3aec2;opacity:.6;animation:up .8s 1.8s backwards}
@keyframes up{from{opacity:0;transform:translateY(16px)}}
#intro .tick{animation:tk .3s backwards}
@keyframes tk{from{opacity:0}}
#intro .glare{animation:glare 2.6s 1.2s ease-in-out infinite}
@keyframes glare{0%{transform:translateX(-160px)}60%,100%{transform:translateX(160px)}}
#intro .hand{animation:tk .6s 1.3s backwards}
#cartBtn.bump{animation:bump .55s cubic-bezier(.3,1.6,.5,1)}
@keyframes bump{40%{transform:scale(1.2)}}
@media (prefers-reduced-motion:reduce){#intro *{animation:none!important}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  // تکان خوردن دکمه‌ی سبد با هر افزودن
  const count = document.getElementById("count"), cartBtn = document.getElementById("cartBtn");
  if (count && cartBtn) new MutationObserver(() => {
    cartBtn.classList.remove("bump"); void cartBtn.offsetWidth; cartBtn.classList.add("bump");
  }).observe(count, {childList: true, characterData: true, subtree: true});

  // فقط یک بار در هر بازدید نمایش داده می‌شود
  try { if (sessionStorage.getItem("introSeen")) return; sessionStorage.setItem("introSeen", "1"); } catch (e) {}

  let marks = "";
  for (let i = 0; i < 60; i++) {
    const big = i % 5 === 0;
    marks += `<line class="tick" style="animation-delay:${(.5 + i * .015).toFixed(3)}s" x1="100" y1="${big ? 23 : 25}" x2="100" y2="${big ? 36 : 29}"
      stroke="${big ? "#f8e1ad" : "rgba(255,255,255,.35)"}" stroke-width="${big ? 3.4 : 1}" stroke-linecap="round" transform="rotate(${i * 6} 100 100)"/>`;
  }
  const intro = document.createElement("div");
  intro.id = "intro";
  intro.innerHTML = `
<svg class="w" viewBox="0 -45 210 290" aria-hidden="true">
 <defs>
  <linearGradient id="ig" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6a35"/><stop offset=".35" stop-color="#f8e1ad"/><stop offset=".65" stop-color="#b08446"/><stop offset="1" stop-color="#f3d79a"/></linearGradient>
  <linearGradient id="is" x1="0" x2="1"><stop offset="0" stop-color="#141b27"/><stop offset=".5" stop-color="#2b3649"/><stop offset="1" stop-color="#141b27"/></linearGradient>
  <radialGradient id="id" cx=".4" cy=".35"><stop offset="0" stop-color="#22324d"/><stop offset="1" stop-color="#080d18"/></radialGradient>
  <linearGradient id="il" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="ic"><circle cx="100" cy="100" r="80"/></clipPath>
 </defs>
 <rect x="64" y="-45" width="72" height="85" rx="12" fill="url(#is)"/>
 <rect x="64" y="160" width="72" height="85" rx="12" fill="url(#is)"/>
 <rect x="188" y="91" width="12" height="18" rx="3" fill="url(#ig)"/>
 <circle cx="100" cy="100" r="90" fill="url(#ig)"/>
 <circle cx="100" cy="100" r="80" fill="url(#id)"/>
 <circle cx="100" cy="100" r="58" fill="none" stroke="rgba(224,181,106,.25)"/>
 ${marks}
 <text x="100" y="74" text-anchor="middle" font-family="Vazirmatn,Tahoma" font-size="9" fill="#f8e1ad">فروشگاه ساعت</text>
 <rect x="134" y="93" width="22" height="14" rx="2" fill="#eef2f7"/>
 <text id="iday" x="145" y="104" text-anchor="middle" font-family="Vazirmatn,Tahoma" font-size="9" font-weight="700" fill="#111"></text>
 <g class="hand">
  <line id="ihh" x1="100" y1="110" x2="100" y2="60" stroke="#f8e1ad" stroke-width="5.5" stroke-linecap="round"/>
  <line id="imh" x1="100" y1="112" x2="100" y2="34" stroke="#f3d79a" stroke-width="3.4" stroke-linecap="round"/>
  <g id="ish"><line x1="100" y1="122" x2="100" y2="28" stroke="#e0b56a" stroke-width="1.3"/><circle cx="100" cy="116" r="3.5" fill="#e0b56a"/></g>
  <circle cx="100" cy="100" r="5" fill="url(#ig)"/><circle cx="100" cy="100" r="1.8" fill="#0b0f1a"/>
 </g>
 <g clip-path="url(#ic)"><g transform="rotate(20 100 100)"><rect class="glare" x="80" y="-20" width="40" height="240" fill="url(#il)"/></g></g>
</svg>
<div class="t" id="itime"></div><div class="d" id="idate"></div><div class="s">برای ورود ضربه بزنید</div>`;
  document.body.prepend(intro);

  const $ = id => document.getElementById(id);
  const rot = (id, deg) => $(id).setAttribute("transform", `rotate(${deg} 100 100)`);
  function tick() {
    const n = new Date(), s = n.getSeconds() + n.getMilliseconds() / 1000, m = n.getMinutes() + s / 60, h = n.getHours() % 12 + m / 60;
    rot("ihh", h * 30); rot("imh", m * 6); rot("ish", s * 6);
    $("itime").textContent = n.toLocaleTimeString("fa-IR");
    $("idate").textContent = n.toLocaleDateString("fa-IR", {weekday: "long", day: "numeric", month: "long", year: "numeric"});
    $("iday").textContent = n.toLocaleDateString("fa-IR", {day: "numeric"});
    if (intro.isConnected) requestAnimationFrame(tick);
  }
  tick();
  let done = false;
  function close() { if (done) return; done = true; intro.classList.add("hide"); setTimeout(() => intro.remove(), 950); }
  intro.onclick = close;
  setTimeout(close, 4200);
})();
