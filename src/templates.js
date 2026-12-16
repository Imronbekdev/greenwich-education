import { SITE, COURSES, courseUrl } from "./data.js";
import { pattern } from "./patterns.js";
import { GLYPHS } from "./glyphs.js";
export { GLYPHS };
import { DEMO } from "./demo.js";
import { demoFlag, telFab, social } from "./demo-sections.js";

export const arrow = '<svg class="btn__ar" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
export const vars = (c) => `--c:${c.c};--ink-c:${c.ink};--acc:${c.acc};--txt:${c.ink === "#fff" ? c.c : c.acc};--rule:${c.ink === "#fff" ? "rgba(255,255,255,.22)" : "rgba(0,0,0,.15)"}`;
const zh = (c) => (c.id === "zh" ? " zh" : "");
const catLabel = (c) => (c.cat === "til" ? "Til" : "Kasb");
const tel = (i = 0) => `<a href="tel:${SITE.phones[i].tel}">${SITE.phones[i].label}</a>`;

/* A course "plate": the course's visual. Uses the art-directed photo when it exists, otherwise the illustrated pattern. */
export function plate(c, ctx, { size = "md", greet = true } = {}) {
  const img = ctx.images.has(`courses/${c.slug}.webp`);
  return `<span class="plate plate--${size}${img ? " has-img" : ""}" style="${vars(c)}">
    <span class="plate__pat">${pattern(c)}</span>
    ${img ? `<img class="plate__img" src="/img/courses/${c.slug}.webp" alt="" width="895" height="1120" loading="lazy" decoding="async">` : ""}
    ${greet && !img ? `<span class="plate__greet${zh(c)}">${c.greet}</span>` : ""}
  </span>`;
}

export function page({ title, desc, path, pageId, body, ctx, theme = "" }) {
  const full = title ? `${title} — ${SITE.name}` : `${SITE.name} — tillar, buxgalteriya va 1C · Chilonzor`;
  return `<!doctype html>
<html lang="uz">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${full}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${SITE.url}${path}">
<meta property="og:type" content="website">
<meta property="og:title" content="${full}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${SITE.url}${path}">
<meta property="og:image" content="${SITE.url}/img/og.png">
<meta name="theme-color" content="#021D44">
<link rel="icon" href="/img/crest.webp" type="image/webp">
<link rel="preload" href="/fonts/noto-serif-display-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/commissioner-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/app.css?v=${ctx.v}">
<script>try{if(sessionStorage.getItem("gw-nav"))document.documentElement.classList.add("from-nav")}catch(e){}</script>
<script type="application/ld+json">${JSON.stringify({
  "@context": "https://schema.org", "@type": "EducationalOrganization", name: SITE.name, url: SITE.url,
  logo: `${SITE.url}/img/crest.webp`, telephone: SITE.phones.map((p) => p.tel),
  address: { "@type": "PostalAddress", addressLocality: "Toshkent", addressRegion: SITE.district, addressCountry: "UZ" },
}).replace(/</g, "\\u003c")}</script>
</head>
<body class="is-loading ${theme}" data-page="${pageId}">
<a class="skip" href="#main">Asosiy qismga oʻtish</a>
${curtain()}
${header(ctx, pageId)}
${mobileMenu()}
<main id="main">
${body}
</main>
${footer()}
<div class="mbar" data-mbar><a class="btn btn--ghost-w" href="tel:${SITE.phones[0].tel}">Qoʻngʻiroq</a><a class="btn btn--red" href="#ariza" data-scroll>Roʻyxatdan oʻtish</a></div>
${telFab()}
${demoFlag()}
<div class="cursor" aria-hidden="true"><span>Ochish</span></div>
<div class="toast" role="status" aria-live="polite"></div>
<script src="/app.js?v=${ctx.v}" defer></script>
</body>
</html>`;
}

function curtain() {
  return `<div class="curtain" aria-hidden="true">
  <i class="q q--tl"></i><i class="q q--tr"></i><i class="q q--bl"></i><i class="q q--br"></i>
  <div class="curtain__mark"><img src="/img/crest.webp" alt=""><span>GREENWICH</span></div>
</div>`;
}

function header(ctx, pageId) {
  const til = COURSES.filter((c) => c.cat === "til"), kasb = COURSES.filter((c) => c.cat === "kasb");
  const li = (c, i) => `<li style="--i:${i}"><a href="${courseUrl(c)}" data-mega-item="${c.id}"><small>${c.code}</small><span>${c.name}</span><span class="${zh(c).trim()}">${c.greet}</span></a></li>`;
  const cur = (p) => (pageId === p ? ' aria-current="page"' : "");
  return `<header class="hdr" data-hdr>
  <div class="hdr__bar"><span>${SITE.admissions}</span>${tel(0)}<a href="tel:${SITE.phones[1].tel}" class="hide-sm">${SITE.phones[1].label}</a></div>
  <div class="hdr__in">
    <a class="brand" href="/" aria-label="${SITE.name} — bosh sahifa">
      <img src="/img/crest.webp" alt="" width="44" height="40">
      <span class="brand__w"><b>GREENWICH</b><i>Education</i></span>
    </a>
    <nav class="nav" aria-label="Asosiy">
      <button class="nav__link" data-mega-btn aria-expanded="false" aria-controls="mega"${pageId.startsWith("course") || pageId === "catalogue" ? ' aria-current="page"' : ""}><span class="roll" data-t="Kurslar">Kurslar</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></button>
      <a class="nav__link" href="/#yol" data-scroll><span class="roll" data-t="Oʻqish yoʻli">Oʻqish yoʻli</span></a>
      ${DEMO.on ? `<a class="nav__link" href="/#narxlar" data-scroll><span class="roll" data-t="Narxlar">Narxlar</span></a><a class="nav__link" href="/#ustozlar" data-scroll><span class="roll" data-t="Ustozlar">Ustozlar</span></a>` : ""}
      <a class="nav__link" href="/#aloqa" data-scroll${cur("x")}><span class="roll" data-t="Aloqa">Aloqa</span></a>
    </nav>
    <div class="hdr__act">
      <a class="hdr__tel" href="tel:${SITE.phones[0].tel}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z"/></svg>${SITE.phones[0].label}</a>
      <a class="btn btn--red magnetic" href="#ariza" data-scroll><span class="btn__t">Roʻyxatdan oʻtish</span>${arrow}</a>
    </div>
    <button class="burger" aria-label="Menyuni ochish" aria-expanded="false" aria-controls="mmenu"><span></span><span></span></button>
  </div>
  <div class="prog" aria-hidden="true"><b>A</b><i><s></s></i><b>Z</b></div>
  <div class="mega" id="mega" role="region" aria-label="Kurslar menyusi">
    <div class="mega__in">
      <div class="mega__col">
        <span class="lbl">Tillar</span><ul class="mega__list">${til.map(li).join("")}</ul>
        <span class="lbl" style="margin-top:26px">Kasb</span><ul class="mega__list">${kasb.map((c, i) => li(c, i + 5)).join("")}</ul>
      </div>
      <div class="mega__preview">${COURSES.map((c) => `<a class="mp" href="${courseUrl(c)}" data-mp="${c.id}" tabindex="-1" aria-hidden="true">${plate(c, ctx, { size: "mega" })}<span class="mp__meta"><b>${c.name}</b><span>${c.note}</span></span></a>`).join("")}</div>
      <div class="mega__side">
        <span class="lbl">Qabul</span>
        <p class="mega__big">Sentyabr oyi uchun qabul ochiq.</p>
        <a class="link-ar" href="#ariza" data-scroll>Ariza qoldirish</a>
        <a class="link-ar" href="/kurslar/">Barcha kurslar</a>
      </div>
    </div>
  </div>
</header>`;
}

function mobileMenu() {
  return `<div class="mmenu" id="mmenu" aria-hidden="true">
  <div class="mmenu__bg"><i></i><i></i><i></i><i></i></div>
  <div class="mmenu__in">
    <nav aria-label="Mobil menyu">
      <button class="mm__item" data-mm-acc aria-expanded="false">Kurslar<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></button>
      <ul class="mm__sub">${COURSES.map((c) => `<li><a href="${courseUrl(c)}">${c.name}<span class="${zh(c).trim()}">${c.greet}</span></a></li>`).join("")}<li><a href="/kurslar/">Barcha kurslar<span>→</span></a></li></ul>
      <a class="mm__item" href="/#yol" data-scroll>Oʻqish yoʻli</a>
      ${DEMO.on ? `<a class="mm__item" href="/#narxlar" data-scroll>Narxlar</a><a class="mm__item" href="/#ustozlar" data-scroll>Ustozlar</a><a class="mm__item" href="/#fikrlar" data-scroll>Fikrlar</a><a class="mm__item" href="/#savollar" data-scroll>Savollar</a>` : ""}
      <a class="mm__item" href="/#aloqa" data-scroll>Aloqa</a>
      <a class="mm__item" href="#ariza" data-scroll>Roʻyxatdan oʻtish</a>
    </nav>
    <div class="mm__foot">${tel(0)}${tel(1)}<span>${SITE.district}</span></div>
  </div>
</div>`;
}

function footer() {
  const til = COURSES.filter((c) => c.cat === "til"), kasb = COURSES.filter((c) => c.cat === "kasb");
  return `<footer class="ftr">
  <div class="wrap">
    <div class="ftr__top">
      <div class="ftr__brand"><span class="ftr__crest"><img src="/img/crest.webp" alt="${SITE.name} gerbi"></span><i class="gold"></i><p>Birinchi harfdan — erkin nutqqacha.</p></div>
      <div class="ftr__cols">
        <div><span class="lbl">Tillar</span>${til.map((c) => `<a href="${courseUrl(c)}">${c.name}</a>`).join("")}</div>
        <div><span class="lbl">Kasb</span>${kasb.map((c) => `<a href="${courseUrl(c)}">${c.name}</a>`).join("")}<span class="lbl" style="margin-top:20px">Sahifalar</span><a href="/kurslar/">Barcha kurslar</a><a href="/#yol" data-scroll>Oʻqish yoʻli</a></div>
        <div><span class="lbl">Aloqa</span>${tel(0)}${tel(1)}<span>${SITE.district}</span>${DEMO.on ? social("soc--ftr") : ""}</div>
      </div>
    </div>
    <div class="ftr__word" aria-hidden="true" data-ftr-word>GREENWICH</div>
    <div class="ftr__bot"><span>© 2026 ${SITE.name}</span><span>${SITE.district}, Toshkent</span></div>
  </div>
</footer>`;
}

/* ---------- Shared sections ---------- */
export function enrol(preselect = null, heading = 'Sentyabr qabuli <em>ochiq.</em>') {
  return `<section class="enrol" id="ariza">
  <div class="wrap enrol__in">
    <div class="enrol__copy">
      <p class="eyebrow light"><span class="idx">Z</span>Roʻyxatdan oʻtish</p>
      <h2 class="h2 split light">${heading}</h2>
      <p class="lead light reveal">Ismingiz va raqamingizni qoldiring, kursni tanlang — keyin bitta qoʻngʻiroq bilan joyingizni band qilasiz.</p>
      <div class="enrol__tels reveal">${SITE.phones.map((p) => `<a href="tel:${p.tel}">${p.label}</a>`).join("")}</div>
    </div>
    <form class="form reveal" novalidate data-form>
      <div class="form__body">
        <div class="fld"><input id="f-name" name="name" autocomplete="given-name" placeholder=" " required minlength="2"><label for="f-name">Ismingiz</label><p class="fld__err" id="e-name">Ismingizni kiriting</p></div>
        <div class="fld"><input id="f-tel" name="tel" inputmode="tel" autocomplete="tel" placeholder=" " required><label for="f-tel">Telefon raqam</label><p class="fld__err" id="e-tel">Raqamni toʻliq kiriting: +998 XX XXX XX XX</p></div>
        <fieldset class="chips"><legend>Qaysi kurs?</legend>
          <div class="chips__in">${COURSES.map((c) => `<button type="button" class="chip" aria-pressed="${c.id === preselect}" data-chip="${c.id}">${c.name}</button>`).join("")}</div>
          <p class="fld__err" id="e-course">Kursni tanlang</p>
        </fieldset>
        <button class="btn btn--red btn--lg btn--block magnetic" type="submit"><span class="btn__t">Davom etish</span>${arrow}<i class="btn__line"></i></button>
        <p class="form__note">${DEMO.on ? "Demo: yuborgandan keyin ariza administrator Telegramiga qanday kelishini koʻrasiz." : "Onlayn ariza tizimi tez orada ulanadi. Hozircha yakuniy qadam — qoʻngʻiroq."}</p>
      </div>
      <div class="form__ok" aria-live="polite">
        <svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><path d="M24 41l11 11 22-24"/></svg>
        <h3 data-ok-title>Rahmat!</h3>
        <p data-ok-text>Joyingizni band qilish uchun qoʻngʻiroq qiling.</p>
        <div class="form__calls">${SITE.phones.map((p, i) => `<a class="btn ${i ? "btn--ghost" : "btn--red"} btn--lg" href="tel:${p.tel}">${p.label}</a>`).join("")}</div>
        ${DEMO.on ? `<div class="tgprev" aria-label="Administrator Telegramiga keladigan xabar namunasi"><span class="lbl">Administrator Telegramiga keladi ${'<span class="nm">Demo</span>'}</span><div class="tgprev__msg"><b>Yangi ariza — Greenwich Education</b><span data-tg-body></span><small data-tg-time></small></div></div>` : ""}
        <button type="button" class="link-ar" data-form-reset>Maʼlumotni oʻzgartirish</button>
      </div>
    </form>
  </div>
</section>`;
}

/* Journey marks: knowledge grows from one letter to a fluent sentence — typography, not clip-art. */
const SEAL = `<svg class="jseal" viewBox="0 0 120 150" aria-hidden="true"><circle pathLength="1" cx="60" cy="56" r="44"/><circle pathLength="1" cx="60" cy="56" r="34"/><path class="r" pathLength="1" d="M42 92 30 140l30-16 30 16-12-48"/><path pathLength="1" d="M44 57l11 11 22-24"/></svg>`;
const SPEAK = { en: "I can speak.", ru: "Я говорю.", de: "Ich spreche.", tr: "Konuşabiliyorum.", zh: "我会说。" };
export function illo(k, c) {
  const zh = c && c.id === "zh" ? " zh" : "";
  if (c && c.cat === "kasb") return { start: `<span class="jw jw--xl">Dt</span>`, learn: `<span class="jw jw--lg">Dt <i>|</i> Kt</span>`, practice: `<span class="jw jw--md">500 000<br><em>= 500 000</em></span>`, goal: `<span class="jw jw--md"><em>Balans</em> ✓</span>`, cert: SEAL }[k];
  if (c) {
    const L = c.letters.map((l) => l[0]);
    return { start: `<span class="jw jw--xl${zh}">${L[0]}</span>`, learn: `<span class="jw jw--lg${zh}">${L.slice(0, 3).join(" ")}</span>`, practice: `<span class="jw jw--md${zh}">— ${c.greet}!<br><em>— Salom!</em></span>`, goal: `<span class="jw jw--md${zh}"><em>${SPEAK[c.id]}</em></span>`, cert: SEAL }[k];
  }
  return { start: `<span class="jw jw--xl">A</span>`, learn: `<span class="jw jw--lg">A b d</span>`, practice: `<span class="jw jw--md">— Hello!<br><em>— Salom!</em></span>`, goal: `<span class="jw jw--md"><em>Erkin gapiraman.</em></span>`, cert: SEAL }[k];
}

export const STEPS = [
  { k: "start", t: "Birinchi dars", d: "Birinchi harf, birinchi soʻz. Hammasi shu yerdan boshlanadi." },
  { k: "learn", t: "Tushunish", d: "Qoidalar, tuzilish va mantiq — nazariy bilim mustahkam poydevor boʻladi." },
  { k: "practice", t: "Amaliyot", d: "Gapirish, yozish, hisoblash — bilim muntazam mashqda koʻnikmaga aylanadi." },
  { k: "goal", t: "Maqsad", d: "Erkin muloqot yoki kasbda qoʻllash — oʻqish natijasi yangi imkoniyat ochadi." },
  { k: "cert", t: "Sertifikat", d: "Buxgalteriya va 1C kursi sertifikat bilan yakunlanadi." },
];

/* The A → Z line: the real A outline is inked first, one continuous stroke loops through each step,
   and the journey ends by inking a real Z outline. */
export function journeyPath(xs, base = 380) {
  const ax = 40, top = 140, foot = top + GLYPHS.A.h;
  let d = `M${ax + GLYPHS.A.w - 6} ${foot} C${ax + GLYPHS.A.w + 60} ${foot} ${ax + GLYPHS.A.w + 40} ${base} ${xs[0] - 260} ${base} C${xs[0] - 180} ${base} ${xs[0] - 140} ${base} ${xs[0] - 120} ${base}`;
  xs.forEach((x, i) => {
    d += ` C${x - 40} ${base} ${x + 34} ${base - 70} ${x} ${base - 96} C${x - 36} ${base - 122} ${x - 70} ${base - 40} ${x - 16} ${base - 14} C${x + 30} ${base + 8} ${x + 70} ${base} ${x + 130} ${base}`;
    const next = xs[i + 1];
    if (next) d += ` C${x + 300} ${base} ${(x + next) / 2} ${base + (i % 2 ? -40 : 40)} ${next - 120} ${base}`;
  });
  const zx = xs[xs.length - 1] + 320;
  d += ` C${zx - 120} ${base} ${zx - 60} ${foot} ${zx + 4} ${foot}`;
  return { d, width: zx + GLYPHS.Z.w + 60, a: `translate(${ax} ${top})`, z: `translate(${zx} ${top})` };
}
