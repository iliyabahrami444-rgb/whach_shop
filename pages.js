// محتوای صفحه‌های درباره‌ی ما / تماس / سوالات متداول / قوانین
(function () {
  const P = document.body.dataset.page, I = typeof INFO !== "undefined" ? INFO : {};
  const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const T = {about: "درباره‌ی ما", contact: "تماس با ما", faq: "سوالات متداول", rules: "قوانین و حریم خصوصی"};
  document.title = T[P] + " | فروشگاه ساعت بابایی";
  const sec = (t, b) => `<div class="panel"><h3 style="margin:0 0 8px;color:var(--gold2)">${t}</h3>${b}</div>`;
  let body = "";
  if (P === "about") body = sec("ما که هستیم؟", e(I.about).split("\n").map(x => `<p style="margin:0 0 8px">${x}</p>`).join(""))
    + `<div class="feats"><div class="feat"><div class="num">✦</div><h3>انتخاب آسان</h3><p>فیلتر برند، قیمت، جنسیت و نوع موتور</p></div>
    <div class="feat"><div class="num">✓</div><h3>خرید ساده</h3><p>ثبت سفارش در چند ثانیه و پیگیری با کد</p></div>
    <div class="feat"><div class="num">☏</div><h3>هماهنگی تلفنی</h3><p>بعد از ثبت سفارش با شما تماس می‌گیریم</p></div></div>
    <p style="text-align:center;margin-top:24px"><a class="btn pri" href="./">دیدن ساعت‌ها</a></p>`;
  if (P === "contact") {
    const L = [];
    if (I.phone) L.push(`<a class="btn" href="tel:${e(I.phone)}">تماس: <span dir="ltr">${e(I.phone)}</span></a>`);
    if (I.whatsapp) L.push(`<a class="btn" target="_blank" rel="noopener" href="https://wa.me/${e(I.whatsapp)}">واتساپ</a>`);
    if (I.telegram) L.push(`<a class="btn" target="_blank" rel="noopener" href="https://t.me/${e(I.telegram)}">تلگرام</a>`);
    if (I.instagram) L.push(`<a class="btn" target="_blank" rel="noopener" href="https://instagram.com/${e(I.instagram)}">اینستاگرام</a>`);
    body = sec("راه‌های ارتباطی", L.length ? `<div style="display:flex;flex-wrap:wrap;gap:10px">${L.join("")}</div>` : "<p>اطلاعات تماس به‌زودی اضافه می‌شود. تا آن موقع می‌توانید سفارش را از صفحه‌ی فروشگاه ثبت کنید.</p>")
      + (I.address ? sec("آدرس", `<p style="margin:0">${e(I.address)}</p>`) : "") + (I.hours ? sec("ساعت پاسخ‌گویی", `<p style="margin:0">${e(I.hours)}</p>`) : "");
  }
  if (P === "faq") {
    const Q = [["چطور سفارش بدهم؟", "ساعت دلخواهت را به سبد خرید اضافه کن، وارد حساب کاربری‌ات شو (یا با شماره موبایل ثبت‌نام کن) و سفارش را ثبت کن. بعد از ثبت، یک کد پیگیری می‌گیری."],
      ["روش پرداخت چیست؟", "بعد از ثبت سفارش با شما تماس می‌گیریم و روش پرداخت را هماهنگ می‌کنیم."],
      ["سفارشم را چطور پیگیری کنم؟", "در صفحه‌ی اصلی، بخش «پیگیری سفارش»، کد پیگیری و شماره‌ات را وارد کن. اگر با حساب کاربری سفارش داده باشی، در پنل کاربری هم می‌بینی."],
      ["هزینه و زمان ارسال چقدر است؟", I.shipping], ["گارانتی دارد؟", I.warranty], ["اگر مشکلی در سفارش بود؟", I.returns],
      ["ثبت‌نام لازم است؟", "بله. برای ثبت سفارش باید با شماره موبایل و یک رمز ثبت‌نام کنی. ثبت‌نام چند ثانیه طول می‌کشد و سفارش‌هایت یک‌جا در پنل کاربری نمایش داده می‌شود."]];
    body = `<div class="panel">${Q.map(([q, a], i) => `<details ${i ? "" : "open"}><summary>${q}</summary><p>${e(a)}</p></details>`).join("")}</div>`;
  }
  if (P === "rules") body = sec("ثبت سفارش", "<p>سفارش شما پس از ثبت و هماهنگی تلفنی قطعی می‌شود. قیمت‌ها و موجودی ممکن است بدون اطلاع قبلی تغییر کند.</p>")
    + sec("ارسال", `<p>${e(I.shipping)}</p>`) + sec("گارانتی", `<p>${e(I.warranty)}</p>`) + sec("مرجوعی و مشکلات سفارش", `<p>${e(I.returns)}</p>`)
    + sec("حریم خصوصی", "<p>نام، شماره تماس و آدرس شما فقط برای ثبت و ارسال سفارش و ارتباط با شما استفاده می‌شود. رمز عبور حساب کاربری به‌صورت رمزنگاری‌شده ذخیره می‌شود.</p>");
  document.body.insertAdjacentHTML("afterbegin", `<header><h1><a href="./" style="color:inherit;text-decoration:none">فروشگاه ساعت <span>بابایی</span></a></h1></header>
  <main><h2 style="font-size:clamp(1.6rem,5vw,2.4rem);margin:10px 0 20px;animation:rise .7s backwards">${T[P]}</h2>${body}</main>`);
})();
