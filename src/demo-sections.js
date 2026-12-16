// Demo sections built from src/demo.js. Each block carries a visible "Namuna" badge.
import { COURSES, SITE, courseUrl, byId } from "./data.js";
import { DEMO, fmtSum } from "./demo.js";
import { arrow, vars } from "./templates.js";

export const nm = (t = "Namuna") => `<span class="nm" title="Namuna maʼlumot — haqiqiy maʼlumot bilan almashtiriladi">${t}</span>`;
const initials = (n) => n.split(" ").map((w) => w[0]).join("").slice(0, 2);
const ico = {
  tg: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.5 4.5L2.8 11.7c-.9.4-.9 1.4 0 1.7l4.7 1.5 1.8 5.6c.2.7 1.1.9 1.6.4l2.6-2.4 4.9 3.6c.6.4 1.4.1 1.6-.6l3-15c.2-1-.7-1.7-1.5-1.3zM9.6 14.3l8.4-6.9-6.6 8.2-.3 3.4-1.5-4.7z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3"/></svg>',
  pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 00-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 00-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z"/></svg>',
};

/* Telegram / Instagram buttons: in demo they only explain, because the usernames are placeholders */
export const social = (cls = "") => `<div class="soc ${cls}">
  <button type="button" class="soc__b soc__b--tg" data-demo-link="Telegram">${ico.tg}<span>Telegram<small>${DEMO.contact.telegram}</small></span></button>
  <button type="button" class="soc__b soc__b--ig" data-demo-link="Instagram">${ico.ig}<span>Instagram<small>${DEMO.contact.instagram}</small></span></button>
</div>`;

/* Premium monogram avatar; a real photo at /img/people/<slug>.webp replaces it automatically */
const slugify = (n) => n.toLowerCase().replace(/[ʻʼ'`]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const avatar = (name, c, { size = "md", ctx = null, role = "" } = {}) => {
  const photo = ctx && ctx.images.has(`people/${slugify(name)}.webp`);
  return `<span class="av av--${size}" style="${vars(c)}" aria-hidden="true">
    ${photo ? `<img src="/img/people/${slugify(name)}.webp" alt="" loading="lazy">` : `<span class="av__in"><b>${initials(name)}</b></span>`}
    <i class="av__code">${role || c.code}</i></span>`;
};

export const teacherCard = (t, { compact = false, ctx = null } = {}) => {
  const c = byId(t.course);
  return `<article class="tch${compact ? " tch--c" : ""}" style="${vars(c)}">
  ${avatar(t.name, c, { size: "xl", role: "Ustoz", ctx })}
  <div class="tch__b"><h3>${t.name}</h3><p class="tch__c">${c.name} ustozi</p>
    <dl><div><dt>Malaka</dt><dd>${t.cred}</dd></div><div><dt>Tajriba</dt><dd>${t.years} yil</dd></div></dl></div>
</article>`;
};

export const reviewCard = (r, ctx = null) => {
  const c = byId(r.course);
  return `<figure class="rev" style="${vars(c)}">
  <div class="rev__top"><span class="rev__res">${r.result}</span><span class="rev__k">${c.name}</span></div>
  ${stars}<blockquote>“${r.text}”</blockquote>
  <figcaption>${avatar(r.name, c, { size: "sm", ctx })}<span class="rev__who"><b>${r.name}</b><small>${r.meta || ""}</small></span>${nm()}</figcaption>
</figure>`;
};

export function certificateSvg(title = "Buxgalteriya va 1C") {
  return `<svg class="cert" viewBox="0 0 560 396" role="img" aria-label="Sertifikat namunasi">
  <rect width="560" height="396" fill="#fff"/><rect x="12" y="12" width="536" height="372" fill="none" stroke="#021D44" stroke-width="2"/>
  <rect x="20" y="20" width="520" height="356" fill="none" stroke="#C9891E" stroke-width="1"/>
  <image href="/img/crest.webp" x="252" y="34" width="56" height="51"/>
  <text x="280" y="112" text-anchor="middle" font-family="Noto Serif Display,serif" font-size="30" fill="#021D44" letter-spacing="6">SERTIFIKAT</text>
  <text x="280" y="138" text-anchor="middle" font-family="Commissioner,sans-serif" font-size="11" fill="#4A5874" letter-spacing="3">GREENWICH EDUCATION · CHILONZOR</text>
  <text x="280" y="182" text-anchor="middle" font-family="Commissioner,sans-serif" font-size="12" fill="#4A5874">Ushbu sertifikat</text>
  <text x="280" y="218" text-anchor="middle" font-family="Noto Serif Display,serif" font-style="italic" font-size="28" fill="#D52427">[Oʻquvchi ism-familiyasi]</text>
  <line x1="150" y1="230" x2="410" y2="230" stroke="#DCDFE6"/>
  <text x="280" y="256" text-anchor="middle" font-family="Commissioner,sans-serif" font-size="12" fill="#4A5874">«${title}» kursini muvaffaqiyatli tamomlaganini tasdiqlaydi</text>
  <text x="90" y="330" font-family="Commissioner,sans-serif" font-size="10" fill="#4A5874">Sana: __.__.2027</text>
  <line x1="360" y1="318" x2="480" y2="318" stroke="#021D44"/><text x="420" y="334" text-anchor="middle" font-family="Commissioner,sans-serif" font-size="10" fill="#4A5874">Direktor</text>
  <circle cx="300" cy="318" r="26" fill="none" stroke="#D52427" stroke-width="1.5" opacity=".7"/><text x="300" y="322" text-anchor="middle" font-family="Commissioner,sans-serif" font-size="8" fill="#D52427" opacity=".8">GREENWICH</text>
  <text x="280" y="250" text-anchor="middle" font-family="Commissioner,sans-serif" font-weight="700" font-size="92" fill="#D52427" opacity=".07" transform="rotate(-18 280 220)" letter-spacing="10">NAMUNA</text>
</svg>`;
}

/* ---------------- Feedback: students + teachers ---------------- */
const stars = '<span class="stars" aria-label="5 dan 5">★★★★★</span>';
export function feedback(ctx) {
  const people = {
    s: DEMO.reviews.map((r) => ({ name: r.name, c: byId(r.course), sub: `${byId(r.course).name} · ${r.meta}`, tag: r.result, text: r.text })),
    t: DEMO.teacherQuotes.map((q) => { const t = DEMO.teachers[q.t]; const c = byId(t.course); return { name: t.name, c, sub: `${c.name} ustozi · ${t.years} yil tajriba`, tag: t.cred, text: q.text, role: "Ustoz" }; }),
  };
  const slides = (k) => people[k].map((p, i) => `<figure class="fb__slide${i ? "" : " is-on"}" data-fb-slide="${i}" style="${vars(p.c)}"${i ? " hidden" : ""}>
      <div class="fb__q" aria-hidden="true">“</div>
      <blockquote>${p.text}</blockquote>
      <figcaption>${avatar(p.name, p.c, { size: "lg", ctx, role: p.role || "" })}<span class="fb__who"><b>${p.name}</b><span>${p.sub}</span></span><span class="fb__tag">${p.tag}</span></figcaption>
    </figure>`).join("");
  const thumbs = (k) => people[k].map((p, i) => `<button type="button" class="fb__th${i ? "" : " is-on"}" data-fb-go="${i}" aria-label="${p.name}" aria-pressed="${!i}">${avatar(p.name, p.c, { size: "sm", ctx, role: p.role || "" })}<span><b>${p.name.split(" ")[0]}</b><small>${p.tag}</small></span></button>`).join("");
  const panel = (k, label) => `<div class="fb__panel" data-fb="${k}"${k === "t" ? " hidden" : ""} role="tabpanel" aria-label="${label}">
      <div class="fb__stage">${slides(k)}<div class="fb__bar" aria-hidden="true"><i></i></div></div>
      <div class="fb__thumbs">${thumbs(k)}</div>
    </div>`;
  return `<section class="fb" id="fikrlar">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow"><span class="idx">E</span>Fikrlar ${nm()}</p><h2 class="h2 split">Ular <em>nima deydi.</em></h2></div>
      <div class="sec-head__r">
        <p class="muted reveal">Oʻquvchilar natijasi va ustozlarning yondashuvi — ularning oʻz soʻzlari bilan. Ism, rasm va matnlar — namuna.</p>
        <div class="tabs fb__tabs" role="tablist" aria-label="Fikrlar"><span class="tabs__pill" aria-hidden="true"></span>
          <button role="tab" aria-selected="true" data-fb-tab="s">Oʻquvchilar <small>${people.s.length}</small></button>
          <button role="tab" aria-selected="false" data-fb-tab="t">Ustozlar <small>${people.t.length}</small></button>
        </div>
      </div>
    </div>
    <div class="fb__box reveal">${panel("s", "Oʻquvchilar fikri")}${panel("t", "Ustozlar fikri")}
      <div class="fb__rate">${stars}<span><b>4.9</b> / 5 · Google va Yandex sharhlari</span>${nm()}</div>
    </div>
  </div>
</section>`;
}

/* ---------------- Home sections ---------------- */
export function homeDemo(ctx) {
  if (!DEMO.on) return "";
  const stats = DEMO.stats.map((s) => `<div class="stat"><b><span data-count="${s.n}">0</span>${s.suffix}</b><span>${s.label}</span></div>`).join("");
  const rows = COURSES.map((c) => {
    const d = DEMO.courses[c.id];
    return `<tr style="${vars(c)}"><th scope="row"><a href="${courseUrl(c)}"><i class="sw"></i>${c.name}</a></th><td data-l="Daraja">${d.level}</td><td data-l="Davomiylik">${d.duration}</td><td data-l="Dars kunlari">${d.days}</td><td data-l="Guruh">${d.group}</td><td class="pr" data-l="Narx">${fmtSum(d.price)}<small>/oy</small></td></tr>`;
  }).join("");
  const faq = DEMO.faq.map(([q, a], i) => `<details class="faq__i"${i === 0 ? " open" : ""}><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join("");

  return `
<section class="results" id="natijalar">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow"><span class="idx">D</span>Natijalar ${nm()}</p><h2 class="h2 split">Raqamlar <em>oʻzi gapiradi.</em></h2></div>
      <p class="muted reveal sec-head__r">Bitiruvchilarimiz natijalari va fikrlari. Barcha raqamlar va sharhlar — namuna; ishga tushirishdan oldin markazning haqiqiy natijalari bilan almashtiriladi.</p>
    </div>
    <div class="stats reveal">${stats}</div>
  </div>
</section>

${feedback(ctx)}

<section class="teachers" id="ustozlar">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow"><span class="idx">F</span>Ustozlar ${nm()}</p><h2 class="h2 split">Har bir kursning <em>oʻz ustozi.</em></h2></div>
      <p class="muted reveal sec-head__r">Ism, malaka va tajriba — namuna. Haqiqiy ustozlar, ularning roziligi bilan, rasm va sertifikatlari bilan qoʻshiladi.</p>
    </div>
    <div class="tgrid">${DEMO.teachers.map((t) => teacherCard(t, { ctx })).join("")}</div>
  </div>
</section>

<section class="prices" id="narxlar">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow"><span class="idx">G</span>Narxlar va jadval ${nm()}</p><h2 class="h2 split">Hammasi <em>ochiq-oydin.</em></h2></div>
      <p class="muted reveal sec-head__r">Oylik toʻlov, dars kunlari va guruh hajmi. Narxlar — namuna.</p>
    </div>
    <div class="ptable reveal"><table>
      <thead><tr><th scope="col">Kurs</th><th scope="col">Daraja</th><th scope="col">Davomiylik</th><th scope="col">Dars kunlari</th><th scope="col">Guruh</th><th scope="col">Narx</th></tr></thead>
      <tbody>${rows}</tbody>
    </table></div>
    <div class="perks">
      <div class="perk perk--red reveal">
        <span class="lbl">Birinchi qadam</span>
        <h3>Bepul sinov darsi</h3>
        <p>Toʻlovdan oldin bitta darsga qatnashing, ustoz va guruhni koʻring. Darajani aniqlash testi ham bepul.</p>
        <a class="btn btn--white magnetic" href="#ariza" data-scroll><span class="btn__t">Sinov darsiga yozilish</span>${arrow}</a>
      </div>
      <div class="perk perk--cert reveal">
        <div><span class="lbl">Har daraja yakunida</span><h3>Sertifikat</h3><p>Buxgalteriya va 1C kursi sertifikat bilan yakunlanadi. Dizayn — namuna.</p></div>
        ${certificateSvg()}
      </div>
    </div>
  </div>
</section>

<section class="faq" id="savollar">
  <div class="wrap faq__in">
    <div><p class="eyebrow"><span class="idx">H</span>Savollar ${nm()}</p><h2 class="h2 split">Koʻp beriladigan <em>savollar.</em></h2>
      <p class="lead reveal">Javob topmadingizmi? Qoʻngʻiroq qiling yoki Telegramda yozing.</p>${social("reveal")}</div>
    <div class="faq__list reveal">${faq}</div>
  </div>
</section>`;
}

export function contactDemo() {
  if (!DEMO.on) return "";
  const k = DEMO.contact;
  return `<div class="cbox reveal">
    <a class="cmap" href="${k.mapUrl}" target="_blank" rel="noopener" aria-label="Yandex xaritada ochish">
      <svg viewBox="0 0 600 300" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><rect width="600" height="300" fill="#EEF1F6"/>
        <g stroke="#fff" stroke-width="14" fill="none"><path d="M-10 210 L610 150"/><path d="M180 -10 L250 310"/><path d="M420 -10 L380 310"/></g>
        <g stroke="#fff" stroke-width="6" fill="none"><path d="M-10 80 L610 60"/><path d="M60 -10 L110 310"/><path d="M520 -10 L560 310"/><path d="M-10 270 L610 260"/></g>
        <path d="M0 0h140v40H0z" fill="#E1E8D8" transform="translate(270 70)"/><path d="M0 0h90v60H0z" fill="#E1E8D8" transform="translate(440 190)"/>
      </svg>
      <span class="cmap__pin">${ico.pin}</span>
      <span class="cmap__lbl"><b>Greenwich Education</b><span>Yandex xaritada ochish ↗</span></span>
    </a>
    <dl class="facts"><div><dt>Manzil ${nm()}</dt><dd>${k.address}</dd></div><div><dt>Moʻljal</dt><dd>${k.landmark.replace("Moʻljal: ", "")}</dd></div>
      ${k.hours.map(([d, h]) => `<div><dt>${d}</dt><dd>${h}</dd></div>`).join("")}</dl>
    ${social()}
  </div>`;
}

/* ---------------- Course page ---------------- */
export function courseFacts(c) {
  if (!DEMO.on) return "";
  const d = DEMO.courses[c.id];
  return `<div><dt>Daraja ${nm()}</dt><dd>${d.level}</dd></div>
        <div><dt>Davomiylik</dt><dd>${d.duration}</dd></div>
        <div><dt>Dars kunlari</dt><dd>${d.days}</dd></div>
        <div><dt>Vaqt</dt><dd>${d.time}</dd></div>
        <div><dt>Guruh</dt><dd>${d.group}</dd></div>
        <div class="facts__pr"><dt>Narx</dt><dd>${fmtSum(d.price)} / oy</dd></div>`;
}

export function courseDemo(c, ctx) {
  if (!DEMO.on) return "";
  const d = DEMO.courses[c.id];
  const t = DEMO.teachers[d.teacher];
  const revs = DEMO.reviews.filter((r) => r.course === c.id);
  return `<section class="cdemo">
  <div class="wrap cdemo__in">
    <div class="cdemo__col">
      <p class="eyebrow"><span class="idx">D</span>Ustoz ${nm()}</p>
      ${teacherCard(t, { ctx })}
      ${revs.length ? revs.map((r) => reviewCard(r, ctx)).join("") : `<div class="perk perk--red"><span class="lbl">Birinchi qadam</span><h3>Bepul sinov darsi</h3><p>Toʻlovdan oldin bitta darsga qatnashing va darajangizni bepul aniqlang.</p><a class="btn btn--white" href="#ariza" data-scroll><span class="btn__t">Sinov darsiga yozilish</span>${arrow}</a></div>`}
    </div>
    ${c.cert ? `<div class="cdemo__cert"><p class="eyebrow"><span class="idx">E</span>Sertifikat ${nm()}</p>${certificateSvg(c.name)}</div>` : `<div class="cdemo__col"><p class="eyebrow"><span class="idx">E</span>Savollar ${nm()}</p><div class="faq__list">${DEMO.faq.slice(0, 4).map(([q, a]) => `<details class="faq__i"><summary>${q}<i aria-hidden="true"></i></summary><p>${a}</p></details>`).join("")}</div></div>`}
  </div>
</section>`;
}

/* Small fixed label so nobody mistakes the demo for real data */
export const demoFlag = () => (DEMO.on ? `<div class="demoflag" role="note"><b>Demo</b> Namuna maʼlumotlar bilan</div>` : "");
export const telFab = () => (DEMO.on ? `<button type="button" class="tgfab" data-demo-link="Telegram" aria-label="Telegramda yozish">${ico.tg}</button>` : "");
