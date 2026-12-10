// ورود مشتری با شماره موبایل + کپچای ۴ رقمی لوزی‌شکل + پنل کاربری
(function () {
  const cartBtn = document.getElementById("cartBtn");
  if (!document.getElementById("orderForm") || !cartBtn) return;
  const KEY = "babaeiTok", fa = n => Number(n).toLocaleString("fa-IR"), $ = id => document.getElementById(id);
  const en = s => String(s || "").replace(/[۰-۹]/g, d => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g, d => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
  const tok = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const setTok = t => { try { t ? localStorage.setItem(KEY, t) : localStorage.removeItem(KEY); } catch (e) {} };
  const rnd = (a, b) => a + Math.random() * (b - a);
  let profile = null, mode = "login", code = "", capReset = () => {};

  const st = document.createElement("style");
  st.textContent = `
#acct{max-height:92vh;overflow:auto}
#acct .tabs button.on{background:linear-gradient(135deg,rgba(246,199,122,.6),rgba(236,138,92,.25));border-color:var(--gold)}
.cap{display:flex;align-items:center;gap:10px;justify-content:center}.cap canvas{border-radius:18px;border:1px solid var(--line);max-width:100%}
.dia{display:flex;direction:ltr;justify-content:center;gap:24px;margin:26px 0 22px}
.dm{width:44px;height:44px;border-radius:14px;transform:rotate(45deg);border:2px solid transparent;display:grid;place-items:center;transition:.35s;
 background:linear-gradient(#0e1220,#0e1220) padding-box,linear-gradient(135deg,#3be08a,#f6a15a) border-box;box-shadow:0 0 16px rgba(59,224,138,.25)}
.dm:focus-within{transform:rotate(45deg) scale(1.15);box-shadow:0 0 28px rgba(246,161,90,.55)}
.dm input{transform:rotate(-45deg);width:100%;height:100%;padding:0;border:0;border-radius:0;background:none;box-shadow:none;backdrop-filter:none;text-align:center;font-size:1.3rem;font-weight:800;color:#fff;caret-color:var(--gold)}
.dia.ok .dm{background:linear-gradient(#0e1220,#0e1220) padding-box,linear-gradient(135deg,#3be08a,#9af7c4) border-box;box-shadow:0 0 30px rgba(59,224,138,.7)}
.dia.bad .dm{background:linear-gradient(#1a0e12,#1a0e12) padding-box,linear-gradient(135deg,#ff6b6b,#ff9a6b) border-box;box-shadow:0 0 28px rgba(255,107,107,.6);animation:shk .5s}
@keyframes shk{20%,60%{translate:-7px 0}40%,80%{translate:7px 0}}
.capmsg{text-align:center;color:var(--muted);margin:0;font-size:.9rem}
.ord{padding:14px 0;border-bottom:1px solid var(--line);animation:slide .45s backwards}.ord:last-child{border:0}
.pane[hidden]{display:none}`;
  document.head.appendChild(st);

  // دکمه‌ی ورود/پنل کنار سبد خرید
  const wrap = document.createElement("div"); wrap.style.cssText = "display:flex;gap:8px;align-items:center";
  cartBtn.before(wrap);
  const hb = document.createElement("button"); hb.id = "acctBtn"; hb.className = "ghost"; wrap.append(hb, cartBtn);
  const mq = matchMedia("(max-width:430px)");
  const upd = () => hb.textContent = tok() ? "پنل من" : (mq.matches ? "ورود" : "ورود/ثبت‌نام");
  if (mq.addEventListener) mq.addEventListener("change", upd);
  const dlg = document.createElement("dialog"); dlg.id = "acct";
  dlg.innerHTML = '<button class="ghost" id="acctX" style="float:left;padding:4px 12px">✕</button><div id="acctBox" style="clear:both"></div>';
  document.body.appendChild(dlg);
  $("acctX").onclick = () => dlg.close();
  hb.onclick = () => { tok() ? panelView() : authView(); dlg.showModal(); };

  // ---------- کپچا ----------
  function draw() {
    code = String(1000 + crypto.getRandomValues(new Uint32Array(1))[0] % 9000);
    const x = $("capCv").getContext("2d"), g = x.createLinearGradient(0, 0, 220, 70);
    g.addColorStop(0, "#1a2338"); g.addColorStop(1, "#2a1f14"); x.fillStyle = g; x.fillRect(0, 0, 220, 70);
    for (let i = 0; i < 7; i++) {
      x.strokeStyle = `rgba(${rnd(120, 255)},${rnd(120, 255)},${rnd(80, 200)},.45)`; x.lineWidth = 1.5; x.beginPath();
      x.moveTo(rnd(0, 220), rnd(0, 70)); x.bezierCurveTo(rnd(0, 220), rnd(0, 70), rnd(0, 220), rnd(0, 70), rnd(0, 220), rnd(0, 70)); x.stroke();
    }
    [...code].forEach((d, i) => {
      x.save(); x.translate(34 + i * 50, 48 + rnd(-6, 6)); x.rotate(rnd(-25, 25) * Math.PI / 180);
      x.font = "800 38px Arial"; x.fillStyle = ["#f8e1ad", "#8ef0c0", "#ffb37a", "#cfe0ff"][i]; x.textAlign = "center"; x.fillText(d, 0, 0); x.restore();
    });
    for (let i = 0; i < 40; i++) { x.fillStyle = "rgba(255,255,255,.3)"; x.fillRect(rnd(0, 220), rnd(0, 70), 2, 2); }
  }
  function capInit() {
    const ds = [...document.querySelectorAll("#dia .d")], dia = $("dia");
    const check = () => {
      const v = ds.map(x => x.value).join(""); if (v.length < 4) return;
      if (v === code) { dia.classList.add("ok"); $("capMsg").textContent = "✓ تأیید شد"; $("aBtn").disabled = false; ds.forEach(x => x.readOnly = true); }
      else { dia.classList.add("bad"); setTimeout(capReset, 600); }
    };
    capReset = () => {
      dia.classList.remove("ok", "bad"); ds.forEach(x => { x.value = ""; x.readOnly = false; });
      $("aBtn").disabled = true; $("capMsg").textContent = "کد بالا را وارد کنید؛ خودش بررسی می‌شود."; draw(); ds[0].focus();
    };
    ds.forEach((d, i) => {
      d.oninput = () => { d.value = en(d.value).replace(/\D/g, "").slice(-1); if (d.value && i < 3) ds[i + 1].focus(); check(); };
      d.onkeydown = e => { if (e.key === "Backspace" && !d.value && i > 0) { ds[i - 1].focus(); ds[i - 1].value = ""; } };
    });
    $("capNew").onclick = capReset; draw();
  }

  // ---------- ورود / ثبت‌نام ----------
  function authView() {
    const L = mode === "login";
    $("acctBox").innerHTML = `<div class="tabs"><button class="${L ? "on" : "ghost"}" data-m="login">ورود</button><button class="${L ? "ghost" : "on"}" data-m="signup">ثبت‌نام</button></div>
    <form id="aForm">${L ? "" : '<input name="name" placeholder="نام و نام خانوادگی" required>'}
    <input name="phone" placeholder="شماره موبایل (مثلاً ۰۹۱۲…)" inputmode="tel" dir="ltr" required>
    <input name="pass" type="password" placeholder="رمز عبور (حداقل ۶ کاراکتر)" minlength="6" required>
    <div class="cap"><canvas id="capCv" width="220" height="70"></canvas><button type="button" class="ghost" id="capNew" aria-label="کد جدید">↻</button></div>
    <div class="dia" id="dia">${[0, 1, 2, 3].map(() => '<span class="dm"><input class="d" inputmode="numeric" maxlength="1" autocomplete="off"></span>').join("")}</div>
    <p class="capmsg" id="capMsg"></p><button id="aBtn" disabled>${L ? "ورود به پنل" : "ساخت حساب"}</button><p id="aMsg" style="margin:0"></p></form>`;
    document.querySelector("#acct .tabs").onclick = e => { if (e.target.dataset.m) { mode = e.target.dataset.m; authView(); } };
    capInit(); capReset();
    $("aForm").onsubmit = async e => {
      e.preventDefault(); $("aBtn").disabled = true;
      const f = Object.fromEntries(new FormData($("aForm"))), phone = en(f.phone).replace(/\D/g, "");
      $("aMsg").textContent = "در حال بررسی…";
      const r = L ? await sb.rpc("customer_login", {p_phone: phone, p_pass: f.pass}) : await sb.rpc("customer_signup", {p_phone: phone, p_pass: f.pass, p_name: f.name});
      const m = r.error ? r.error.message : "";
      let msg = "";
      if (/exists/.test(m)) msg = "این شماره قبلاً ثبت‌نام کرده؛ وارد شوید.";
      else if (/bad_phone/.test(m)) msg = "شماره موبایل معتبر نیست.";
      else if (/weak_pass/.test(m)) msg = "رمز باید حداقل ۶ کاراکتر باشد.";
      else if (r.error) msg = "خطا، دوباره امتحان کنید.";
      else if (r.data === "locked") msg = "به‌خاطر چند تلاش ناموفق، ۱۰ دقیقه قفل شد.";
      else if (!r.data) msg = "شماره یا رمز اشتباه است.";
      if (msg) { $("aMsg").textContent = msg; capReset(); return; }
      setTok(r.data); upd(); panelView();
    };
  }

  // ---------- پنل کاربری ----------
  async function loadProfile() {
    const t = tok(); if (!t) return null;
    const r = await sb.rpc("customer_me", {p_token: t}); profile = r.data && r.data[0] || null;
    if (!profile) { setTok(null); upd(); } return profile;
  }
  async function panelView() {
    $("acctBox").innerHTML = '<p class="msg">در حال بارگذاری…</p>';
    const t = tok(), [m, od] = await Promise.all([loadProfile(), sb.rpc("customer_orders", {p_token: t})]);
    if (!m) { authView(); return; }
    const orders = od.data || [], steps = ["جدید", "در حال ارسال", "تحویل شد"];
    const it = typeof items === "function" ? items() : [];
    $("acctBox").innerHTML = `<h2 style="margin:0 0 4px">${esc(m.name) || "مشتری عزیز"}</h2><p dir="ltr" style="margin:0 0 12px;color:var(--muted);text-align:right">${esc(m.phone)}</p>
    <div class="tabs"><button data-p="i">اطلاعات من</button><button class="ghost" data-p="c">سبد خرید</button><button class="ghost" data-p="o">سفارش‌هایم</button></div>
    <div class="pane" id="p-i"><form id="pForm2"><input name="name" placeholder="نام و نام خانوادگی" value="${esc(m.name)}"><textarea name="address" rows="2" placeholder="آدرس">${esc(m.address)}</textarea><button>ذخیره‌ی اطلاعات</button><p id="pMsg2" style="margin:0"></p></form></div>
    <div class="pane" id="p-c" hidden>${it.length ? it.map(({p, q}) => `<div class="line"><span>${esc(p.name)} × ${fa(q)}</span><b>${toman(p.price * q)}</b></div>`).join("")
      + `<p><b>جمع: ${toman(it.reduce((s, {p, q}) => s + p.price * q, 0))}</b></p><button id="goCart">تکمیل خرید</button>` : '<p class="msg" style="animation:none">سبد خرید خالی است.</p>'}</div>
    <div class="pane" id="p-o" hidden>${orders.length ? orders.map(o => `<div class="ord"><b dir="ltr">${esc(o.track_code)}</b> <small>${new Date(o.created_at).toLocaleDateString("fa-IR")}</small>
      <div class="trk">${o.status === "لغو شد" ? '<b class="out">لغو شده</b>' : steps.map((s, k) => `<span class="${k <= steps.indexOf(o.status) ? "on" : ""}">${s === "جدید" ? "ثبت شد" : s}</span>`).join("")}</div>
      ${(o.items || []).map(x => esc(x.name) + " × " + fa(x.qty)).join("، ")}<br><b>${toman(o.total)}</b></div>`).join("")
      : '<p class="msg" style="animation:none">هنوز سفارشی نداری. سفارش‌هایی که بعد از ورود ثبت کنی اینجا نمایش داده می‌شن.</p>'}</div>
    <button class="ghost" id="outBtn" style="margin-top:14px">خروج از حساب</button>`;
    document.querySelector("#acct .tabs").onclick = e => {
      const k = e.target.dataset.p; if (!k) return;
      document.querySelectorAll("#acct .tabs button").forEach(b => b.className = b.dataset.p === k ? "on" : "ghost");
      document.querySelectorAll("#acct .pane").forEach(p => p.hidden = p.id !== "p-" + k);
    };
    $("pForm2").onsubmit = async e => {
      e.preventDefault(); const f = Object.fromEntries(new FormData($("pForm2")));
      await sb.rpc("customer_update", {p_token: t, p_name: f.name, p_address: f.address});
      profile = {...m, ...f}; $("pMsg2").textContent = "ذخیره شد ✓";
    };
    if ($("goCart")) $("goCart").onclick = () => { dlg.close(); cartBtn.click(); };
    $("outBtn").onclick = async () => { await sb.rpc("customer_logout", {p_token: t}); setTok(null); profile = null; upd(); dlg.close(); };
  }

  // ---------- ثبت سفارش با حساب کاربری ----------
  const old = orderForm.onsubmit;
  const refresh = () => { if (typeof load === "function") load().then(() => window.buildSecs && window.buildSecs()); };
  const mk = () => "BW-" + Array.from(crypto.getRandomValues(new Uint8Array(6)), b => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b % 32]).join("");
  orderForm.onsubmit = async e => {
    const t = tok(); if (!t) { e.preventDefault(); needLogin(); return; }
    e.preventDefault(); const it = items(); if (!it.length) return;
    const f = Object.fromEntries(new FormData(orderForm)), tc = mk();
    const {error} = await sb.rpc("customer_order", {p_token: t, p_name: f.customer_name, p_phone: en(f.phone), p_address: f.address,
      p_items: it.map(({p, q}) => ({id: p.id, name: p.name, price: p.price, qty: q})), p_total: it.reduce((s, {p, q}) => s + p.price * q, 0), p_track: tc});
    const oos = error && /out_of_stock:(.*)/.exec(error.message);
    if (oos) { orderMsg.textContent = `موجودی «${oos[1]}» کافی نیست. تعداد را در سبد خرید کم کن.`; refresh(); return; }
    if (error) { orderMsg.textContent = /no_session/.test(error.message) ? "نشست شما تمام شده؛ دوباره وارد شوید." : "ثبت سفارش ناموفق بود، دوباره امتحان کنید."; return; }
    cart = {}; save(); showCart(); orderForm.reset(); refresh();
    orderMsg.innerHTML = `سفارش ثبت شد ✓ و به پنل شما اضافه شد.<br>کد پیگیری: <b style="color:var(--gold2);font-size:1.3em;user-select:all" dir="ltr">${tc}</b>`;
  };
  // پر کردن خودکار فرم سفارش با اطلاعات حساب
  function needLogin() {
    orderForm.hidden = true;
    orderMsg.innerHTML = 'برای ثبت سفارش باید وارد حساب خودت شوی.<br><button type="button" id="needLogin" style="margin-top:10px">ورود / ثبت‌نام</button>';
    $("needLogin").onclick = () => { document.getElementById("dlg").close(); hb.click(); };
  }
  cartBtn.addEventListener("click", () => {
    orderForm.hidden = !tok();
    if (!tok()) { needLogin(); return; }
    if (!profile) return;
    const f = orderForm; if (!f.customer_name.value) f.customer_name.value = profile.name || "";
    if (!f.phone.value) f.phone.value = profile.phone || ""; if (!f.address.value) f.address.value = profile.address || "";
  });
  upd(); loadProfile();
})();
