// صفحه‌ی ورود روان + ساعت زنده‌ی مشترک + تشخیص قدرت دستگاه
(function () {
  const $ = id => document.getElementById(id);

  // ---------- تشخیص قدرت دستگاه ----------
  if (!window.PERF) {
    const n = navigator, c = n.connection || {}, q = location.search;
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let low = rm || !!c.saveData || (n.hardwareConcurrency && n.hardwareConcurrency <= 4) || (n.deviceMemory && n.deviceMemory <= 2);
    try { const t = +localStorage.getItem("perfLowAt2"); if (t && Date.now() - t < 2592e5) low = true; } catch (e) {}
    const full = /[?&]full=1/.test(q);
    if (full) { low = false; try { localStorage.removeItem("perfLowAt2"); } catch (e) {} }
    if (/[?&]lite=1/.test(q)) low = true;
    window.PERF = {low, rm};
    const cl = document.documentElement.classList; cl.add(low ? "perf-low" : "perf-high"); if (rm) cl.add("rm");
    if (!low && !full) {
      // دو بار و بعد از پایان صفحه‌ی ورود می‌سنجد؛ فقط اگر هر دو بار واقعاً کند بود، حالت سبک می‌شود
      const probe = cb => {
        if (document.hidden) return; let f = 0, bad = false; const t0 = performance.now();
        document.addEventListener("visibilitychange", () => { bad = true; }, {once: true});
        (function s(t) { f++; if (t - t0 < 1500) return requestAnimationFrame(s); cb(!bad && f / ((t - t0) / 1000) < 24); })(t0);
      };
      addEventListener("load", () => setTimeout(() => probe(b1 => { if (!b1) return; setTimeout(() => probe(b2 => {
        if (!b2) return; try { localStorage.setItem("perfLowAt2", Date.now()); } catch (e) {}
        window.PERF.low = true; cl.replace("perf-high", "perf-low");
      }), 3000); }), 6500));
    }
  }

  // ---------- ساعت زنده (مشترک بین صفحه‌ی ورود و بنر) ----------
  const dayF = new Intl.DateTimeFormat("fa-IR", {day: "numeric"});
  const timeF = new Intl.DateTimeFormat("fa-IR", {hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false});
  const dateF = new Intl.DateTimeFormat("fa-IR", {weekday: "long", day: "numeric", month: "long", year: "numeric"});
  window.WATCH = {
    svg(p, o = {}) {
      let marks = "";
      for (let i = 0; i < 60; i++) {
        const big = i % 5 === 0;
        marks += `<line${o.stagger ? ` class="tick" style="animation-delay:${(.5 + i * .015).toFixed(3)}s"` : ""} x1="100" y1="${big ? 23 : 25}" x2="100" y2="${big ? 36 : 29}" stroke="${big ? "#f8e1ad" : "rgba(255,255,255,.35)"}" stroke-width="${big ? 3.4 : 1}" stroke-linecap="round" transform="rotate(${i * 6} 100 100)"/>`;
      }
      return `<svg class="w" viewBox="0 -45 210 290" aria-hidden="true"><defs>
  <linearGradient id="${p}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6a35"/><stop offset=".35" stop-color="#f8e1ad"/><stop offset=".65" stop-color="#b08446"/><stop offset="1" stop-color="#f3d79a"/></linearGradient>
  <linearGradient id="${p}s" x1="0" x2="1"><stop offset="0" stop-color="#141b27"/><stop offset=".5" stop-color="#2b3649"/><stop offset="1" stop-color="#141b27"/></linearGradient>
  <radialGradient id="${p}d" cx=".4" cy=".35"><stop offset="0" stop-color="#22324d"/><stop offset="1" stop-color="#080d18"/></radialGradient>
  <linearGradient id="${p}l" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <clipPath id="${p}c"><circle cx="100" cy="100" r="80"/></clipPath></defs>
 <rect x="64" y="-45" width="72" height="85" rx="12" fill="url(#${p}s)"/><rect x="64" y="160" width="72" height="85" rx="12" fill="url(#${p}s)"/>
 <rect x="188" y="91" width="12" height="18" rx="3" fill="url(#${p}g)"/><circle cx="100" cy="100" r="90" fill="url(#${p}g)"/>
 <circle cx="100" cy="100" r="80" fill="url(#${p}d)"/><circle cx="100" cy="100" r="58" fill="none" stroke="rgba(224,181,106,.25)"/>
 ${marks}
 <text x="100" y="74" text-anchor="middle" font-family="Vazirmatn,Tahoma" font-size="9" fill="#f8e1ad">ساعت بابایی</text>
 <rect x="134" y="93" width="22" height="14" rx="2" fill="#eef2f7"/><text id="${p}day" x="145" y="104" text-anchor="middle" font-family="Vazirmatn,Tahoma" font-size="9" font-weight="700" fill="#111"></text>
 <g class="${o.fade ? "hand" : ""}">
  <line id="${p}hh" x1="100" y1="110" x2="100" y2="60" stroke="#f8e1ad" stroke-width="5.5" stroke-linecap="round"/>
  <line id="${p}mh" x1="100" y1="112" x2="100" y2="34" stroke="#f3d79a" stroke-width="3.4" stroke-linecap="round"/>
  <g id="${p}sh"><line x1="100" y1="122" x2="100" y2="28" stroke="#e0b56a" stroke-width="1.3"/><circle cx="100" cy="116" r="3.5" fill="#e0b56a"/></g>
  <circle cx="100" cy="100" r="5" fill="url(#${p}g)"/><circle cx="100" cy="100" r="1.8" fill="#0b0f1a"/></g>
 <g clip-path="url(#${p}c)"><g transform="rotate(20 100 100)"><rect class="glare" x="80" y="-20" width="40" height="240" fill="url(#${p}l)"/></g></g></svg>`;
    },
    // smooth=true: عقربه‌ی ثانیه با ۶۰ فریم؛ در غیر این صورت یک‌بار در ثانیه
    start(p, smooth, onSec) {
      const g = id => document.getElementById(p + id);
      let raf = 0, timer = 0, on = false, last = -1;
      const rot = (el, d) => el && el.setAttribute("transform", `rotate(${d.toFixed(2)} 100 100)`);
      const frame = () => {
        const n = new Date(), sec = n.getSeconds();
        rot(g("sh"), (sec + (smooth ? n.getMilliseconds() / 1000 : 0)) * 6);
        if (sec !== last) {
          last = sec; const m = n.getMinutes() + sec / 60;
          rot(g("mh"), m * 6); rot(g("hh"), (n.getHours() % 12 + m / 60) * 30);
          if (g("day")) g("day").textContent = dayF.format(n);
          if (onSec) onSec(n);
        }
      };
      const loop = () => { if (!on) return; frame(); raf = requestAnimationFrame(loop); };
      return {
        play() { if (on) return; on = true; if (smooth) loop(); else { frame(); timer = setInterval(frame, 1000); } },
        pause() { on = false; cancelAnimationFrame(raf); clearInterval(timer); }
      };
    }
  };

  // ---------- استایل‌ها ----------
  const st = document.createElement("style");
  st.textContent = `
svg.w{display:block;width:100%;height:auto}
svg.w .glare{animation:glare 2.8s ease-in-out infinite}
@keyframes glare{0%{transform:translateX(-160px)}60%,100%{transform:translateX(160px)}}
.perf-low svg.w .glare{animation:none;display:none}
#intro{position:fixed;inset:0;z-index:600;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;cursor:pointer;
background:radial-gradient(circle at 30% 20%,rgba(200,145,63,.35),transparent 55%),radial-gradient(circle at 75% 85%,rgba(30,127,138,.35),transparent 55%),#0b0f1a;transition:opacity .9s ease,visibility .9s}
#intro.hide{opacity:0;visibility:hidden}
#intro .ww{position:relative;width:min(60vw,290px);will-change:transform,opacity;animation:wIn 1.1s cubic-bezier(.2,.8,.2,1) backwards;transition:transform .9s cubic-bezier(.6,0,.4,1),opacity .9s}
#intro .ww::before{content:"";position:absolute;inset:-22%;border-radius:50%;background:radial-gradient(circle,rgba(224,181,106,.32),transparent 65%)}
#intro .ww svg{position:relative}
#intro.hide .ww{transform:scale(1.7) rotate(8deg);opacity:0}
@keyframes wIn{from{opacity:0;transform:scale(.6) rotate(-20deg)}}
#intro .t{font:800 clamp(1.7rem,7vw,2.5rem) Vazirmatn,Tahoma,sans-serif;color:#eef2f7;animation:up .8s .6s backwards}
#intro .d{font:400 1rem Vazirmatn,Tahoma,sans-serif;color:#a3aec2;animation:up .8s .8s backwards}
#intro .s{font:400 .8rem Vazirmatn,Tahoma,sans-serif;color:#a3aec2;opacity:.6;animation:up .8s 1.4s backwards}
@keyframes up{from{opacity:0;transform:translateY(16px)}}
#intro .tick{animation:tk .3s backwards}#intro .hand{animation:tk .6s 1.1s backwards}
@keyframes tk{from{opacity:0}}
#intro.lite .ww{animation-duration:.6s}
#cartBtn.bump{animation:bump .55s cubic-bezier(.3,1.6,.5,1)}
@keyframes bump{40%{transform:scale(1.2)}}
@media (prefers-reduced-motion:reduce){#intro *{animation:none!important}}`;
  document.head.appendChild(st);

  // تکان خوردن دکمه‌ی سبد
  const count = $("count"), cartBtn = $("cartBtn");
  if (count && cartBtn) new MutationObserver(() => {
    cartBtn.classList.remove("bump"); void cartBtn.offsetWidth; cartBtn.classList.add("bump");
  }).observe(count, {childList: true, characterData: true, subtree: true});

  // ---------- صفحه‌ی ورود (یک بار در هر بازدید) ----------
  try { if (sessionStorage.getItem("introSeen")) return; sessionStorage.setItem("introSeen", "1"); } catch (e) {}
  const low = window.PERF.low;
  const intro = document.createElement("div"); intro.id = "intro"; if (low) intro.className = "lite";
  intro.innerHTML = `<div class="ww">${WATCH.svg("i", {stagger: !low, fade: true})}</div><div class="t" id="itime"></div><div class="d" id="idate"></div><div class="s">برای ورود ضربه بزنید</div>`;
  document.body.prepend(intro);
  $("idate").textContent = dateF.format(new Date());
  const ctl = WATCH.start("i", !low, n => { $("itime").textContent = timeF.format(n); });
  ctl.play();
  let done = false;
  function close() { if (done) return; done = true; intro.classList.add("hide"); setTimeout(() => { ctl.pause(); intro.remove(); }, 950); }
  intro.onclick = close;
  setTimeout(close, low ? 2400 : 4200);
})();
