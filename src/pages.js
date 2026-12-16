import { SITE, COURSES, courseUrl } from "./data.js";
import { pattern } from "./patterns.js";
import { arrow, vars, plate, page, enrol, illo, STEPS, journeyPath, GLYPHS } from "./templates.js";
import { DEMO } from "./demo.js";
import { homeDemo, contactDemo, courseFacts, courseDemo } from "./demo-sections.js";

const zh = (c) => (c.id === "zh" ? " zh" : "");
const til = COURSES.filter((c) => c.cat === "til").length, kasb = COURSES.filter((c) => c.cat === "kasb").length;

/* ---------- Journey (home: pinned handwriting line; course pages: compact) ---------- */
function journey(steps, { compact = false, id = "yol", idx = "B", course = null } = {}) {
  const xs = steps.map((_, i) => 760 + i * 760);
  const { d, width, a, z } = journeyPath(xs);
  const stations = steps.map((s, i) => `<div class="jst" data-jst style="--x:${((xs[i] / width) * 100).toFixed(3)}%">
      <div class="jst__illo">${illo(s.k, course)}</div>
      <div class="jst__txt"><span class="jst__n">${String(i + 1).padStart(2, "0")}</span><h3>${s.t}</h3><p>${s.d}</p></div>
    </div>`).join("");
  return `<section class="journey${compact ? " journey--compact" : ""}" id="${id}">
  <div class="journey__pin">
    <div class="journey__head wrap">
      <p class="eyebrow"><span class="idx">${idx}</span>Oʻqish yoʻli</p>
      <h2 class="h2 split">Birinchi harfdan — <em>oxirgisigacha.</em></h2>
    </div>
    <div class="journey__view">
      <div class="journey__track" data-jtrack style="--w:${width}">
        <svg class="journey__line" viewBox="0 0 ${width} 600" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
          <g class="jl-ghost"><path d="${GLYPHS.A.d}" transform="${a}"/><path d="${d}"/><path d="${GLYPHS.Z.d}" transform="${z}"/></g>
          <path class="jl-ink jl-glyph" data-jink d="${GLYPHS.A.d}" transform="${a}"/>
          <path class="jl-ink" data-jink data-jline d="${d}"/>
          <path class="jl-ink jl-glyph" data-jink d="${GLYPHS.Z.d}" transform="${z}"/>
          <circle class="jl-pen" data-jpen r="9" cx="0" cy="0"/>
        </svg>
        ${stations}
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- HOME ---------- */
export function home(ctx) {
  const deck = COURSES.map((c, i) => [c, i]).reverse().map(([c, i]) => `<a class="dcard" data-i="${i}" href="${courseUrl(c)}" style="${vars(c)}" aria-label="${c.name} kursi">
      <span class="dcard__face"><span class="dcard__pat">${pattern(c)}</span>
        <span class="dcard__top"><span>${c.code}</span><span>${c.cat === "til" ? "Til" : "Kasb"}</span></span>
        <span class="dcard__greet${zh(c)}">${c.greet}</span>
        <span class="dcard__bot"><span class="dcard__name">${c.name}</span></span>
        <span class="dcard__shine"></span></span></a>`).join("");

  const rows = COURSES.map((c) => `<a class="crow" href="${courseUrl(c)}" data-cat="${c.cat}" data-flip-id="${c.id}" data-row="${c.id}" style="${vars(c)}">
      <span class="crow__thumb">${plate(c, ctx, { size: "xs", greet: false })}</span>
      <span class="crow__code">${c.code}</span>
      <span class="crow__name">${c.name}</span>
      <span class="crow__greet${zh(c)}">${c.greet}</span>
      <span class="crow__note">${c.note}</span>
      <span class="crow__go">${arrow}</span>
    </a>`).join("");

  const body = `
<section class="hero" id="top">
  <canvas class="glyphs" aria-hidden="true"></canvas>
  <div class="hero__in wrap">
    <div class="hero__copy">
      <p class="eyebrow" data-hero-in><span class="dot"></span>Sentyabr qabuli ochiq · ${SITE.district}</p>
      <h1 class="hero__h" aria-label="Birinchi harfdan erkin nutqqacha.">
        <span class="ln"><span class="ln__i">Birinchi harfdan</span></span>
        <span class="ln ln--rot"><span class="ln__i rot" aria-hidden="true"><span class="rot__w is-on">erkin nutqqacha.</span><span class="rot__w">sertifikatgacha.</span><span class="rot__w">1C balansigacha.</span></span></span>
      </h1>
      <p class="hero__lead" data-hero-in>Ingliz, rus, nemis, turk va xitoy tillari, buxgalteriya va 1C — Chilonzordagi bitta markazda.</p>
      <div class="hero__cta" data-hero-in>
        <a class="btn btn--red btn--lg magnetic" href="#ariza" data-scroll><span class="btn__t">Roʻyxatdan oʻtish</span>${arrow}</a>
        <a class="btn btn--ghost btn--lg" href="#kurslar" data-scroll><span class="btn__t">Kurslarni koʻrish</span></a>
      </div>
      <ul class="hero__facts" data-hero-in><li><b>${til}</b> til</li><li><b>${kasb}</b> kasb kursi</li><li><b>1</b> markaz · Chilonzor</li></ul>
    </div>
    <div class="deck" aria-label="Kurslar">
      <div class="deck__stage" data-deck>${deck}</div>
      <p class="deck__hint" data-hero-in><span class="hint-desk">Kartani tanlang — kurs sahifasi ochiladi</span><span class="hint-touch">Suring va kursni tanlang</span></p>
    </div>
  </div>
  <a class="scrollcue" href="#kurslar" data-scroll aria-label="Pastga"><span></span></a>
</section>

<section class="marq" aria-label="Salomlashuvlar">
  <div class="marq__track" data-marq>${[0, 1].map((k) => `<div class="marq__row"${k ? ' aria-hidden="true"' : ""}>${["Hello", "Привет", "Hallo", "Merhaba", '<span class="zh">你好</span>', "Salom"].map((w) => `<span>${w}</span><i>✦</i>`).join("")}</div>`).join("")}</div>
</section>

<section class="courses" id="kurslar">
  <div class="wrap">
    <div class="sec-head">
      <div><p class="eyebrow"><span class="idx">A</span>Kurslar</p><h2 class="h2 split">Har bir tilning <em>oʻz ovozi</em> bor.</h2></div>
      <div class="sec-head__r">
        <p class="muted reveal">${til} til va ${kasb} kasb kursi. Har bir kursning oʻz sahifasi bor — tanlang va batafsil koʻring.</p>
        <div class="tabs" role="tablist" aria-label="Yoʻnalish"><span class="tabs__pill" aria-hidden="true"></span>
          <button role="tab" aria-selected="true" data-filter="all">Hammasi <small>${COURSES.length}</small></button>
          <button role="tab" aria-selected="false" data-filter="til">Tillar <small>${til}</small></button>
          <button role="tab" aria-selected="false" data-filter="kasb">Kasb <small>${kasb}</small></button>
        </div>
      </div>
    </div>
    <div class="clist" data-clist>${rows}</div>
    <div class="clist__more reveal"><a class="link-ar" href="/kurslar/">Barcha kurslar sahifasi</a></div>
  </div>
  <div class="cfloat" aria-hidden="true">${COURSES.map((c) => `<span class="cfloat__p" data-float="${c.id}">${plate(c, ctx, { size: "float" })}</span>`).join("")}</div>
</section>

${journey(STEPS)}

<section class="ledger" id="kasb">
  <div class="wrap ledger__in">
    <div class="ledger__copy">
      <p class="eyebrow"><span class="idx">C</span>Kasb kursi</p>
      <h2 class="h2 split">Buxgalteriya <em>va 1C</em></h2>
      <p class="lead reveal">Bitta kursda nazariy bilim, 1C dasturida amaliyot va sertifikat. Ikki tomonlama yozuv qanday ishlashini shu yerning oʻzida sinab koʻring.</p>
      <div class="ledger__links reveal">${COURSES.filter((c) => c.cat === "kasb").map((c) => `<a class="lk" href="${courseUrl(c)}" style="${vars(c)}"><span class="lk__sw"></span><b>${c.name}</b><span>${c.lede}</span>${arrow}</a>`).join("")}</div>
    </div>
    ${ledgerWidget()}
  </div>
</section>

${homeDemo(ctx)}

<section class="centre" id="aloqa">
  <div class="wrap centre__in">
    <div class="centre__copy">
      <p class="eyebrow"><span class="idx">${DEMO.on ? "I" : "D"}</span>Markaz</p>
      <h2 class="h2 split">Chilonzor <em>tumanida.</em></h2>
      <p class="lead reveal">Kurslar, qabul va joylar haqida bitta qoʻngʻiroqda bilib olasiz.</p>
    </div>
    ${ctx.images.has("markaz.webp") ? `<div class="centre__media reveal-clip"><img src="/img/markaz.webp" alt="Greenwich Education markazi" loading="lazy" data-parallax></div>` : ""}
    <div class="centre__card reveal">
      <div class="phones">${SITE.phones.map((p) => `<div class="phone"><a href="tel:${p.tel}">${p.label}</a><button type="button" data-copy="${p.tel}">Nusxa olish</button></div>`).join("")}</div>
      ${DEMO.on ? "" : `<dl class="facts"><div><dt>Manzil</dt><dd>${SITE.district}, Toshkent</dd></div><div><dt>Qabul</dt><dd>Sentyabr oyi uchun ochiq</dd></div></dl>`}
    </div>
    ${contactDemo()}
  </div>
</section>

${enrol()}`;
  return page({ title: "", desc: "Greenwich Education — ingliz, rus, nemis, turk va xitoy tillari, buxgalteriya va 1C kurslari. Chilonzor tumani. Sentyabr qabuli ochiq.", path: "/", pageId: "home", body, ctx });
}

export function ledgerWidget() {
  return `<div class="lw reveal" data-ledger>
      <div class="lw__top"><span class="lbl">Interaktiv namuna</span><button class="lw__reset" data-lw-reset>Tozalash</button></div>
      <div class="lw__ops">
        <button data-op="0"><b>Taʼsischi hissa qoʻshdi</b><span>500 000</span></button>
        <button data-op="1"><b>Tovar sotib olindi</b><span>200 000</span></button>
        <button data-op="2"><b>Ish haqi toʻlandi</b><span>150 000</span></button>
      </div>
      <div class="lw__t">
        <div class="lw__col"><h4>Debet</h4><ul data-lw-d></ul><p class="lw__sum"><span>Jami</span><b data-lw-sd>0</b></p></div>
        <div class="lw__col"><h4>Kredit</h4><ul data-lw-k></ul><p class="lw__sum"><span>Jami</span><b data-lw-sk>0</b></p></div>
      </div>
      <div class="lw__eq" data-lw-eq><span>Debet</span><b>=</b><span>Kredit</span><em data-lw-ok>Operatsiyani tanlang</em></div>
      <p class="lw__note">Soddalashtirilgan namuna — kurs dasturidan parcha emas.</p>
    </div>`;
}

function onecWidget() {
  return `<div class="oc reveal" data-onec>
    <div class="lw__top"><span class="lbl">Interaktiv namuna</span><button class="lw__reset" data-oc-reset>Qaytadan</button></div>
    <div class="oc__ops">
      <button data-oc="0"><b>Kassaga pul kirimi</b><span>300 000</span></button>
      <button data-oc="1"><b>Mol yetkazib beruvchiga toʻlov</b><span>120 000</span></button>
    </div>
    <ol class="oc__flow">
      <li data-oc-step="0"><span class="oc__n">1</span><b>Operatsiya</b><em data-oc-a>—</em></li>
      <li data-oc-step="1"><span class="oc__n">2</span><b>Hujjat</b><em data-oc-b>—</em></li>
      <li data-oc-step="2"><span class="oc__n">3</span><b>Provodka</b><em data-oc-c>—</em></li>
    </ol>
    <p class="lw__note">Soddalashtirilgan namuna: dasturda operatsiya hujjat orqali kiritiladi va provodkaga aylanadi.</p>
  </div>`;
}

/* ---------- CATALOGUE ---------- */
export function catalogue(ctx) {
  const cards = COURSES.map((c) => `<a class="ccard${ctx.images.has(`courses/${c.slug}.webp`) ? " ccard--img" : ""}" href="${courseUrl(c)}" data-cat="${c.cat}" data-flip-id="${c.id}" style="${vars(c)}">
    <span class="ccard__in">${plate(c, ctx, { size: "card", greet: false })}
      <span class="ccard__top"><span>${c.code} · ${c.cat === "til" ? "Til" : "Kasb"}</span><span>${c.cert ? "Sertifikat bilan" : "Qabul ochiq"}</span></span>
      <span class="ccard__greet${zh(c)}"><span class="ccard__swap"><span>${c.greet}</span><span>${c.alt}</span></span></span>
      <span class="ccard__name">${c.name}</span><span class="ccard__note">${c.note}</span>
      <span class="ccard__foot"><span>Kurs sahifasi</span><span class="ccard__go">${arrow}</span></span>
      <span class="ccard__spot"></span></span></a>`).join("");
  const body = `
<section class="phead wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Bosh sahifa</a><span>/</span><span aria-current="page">Kurslar</span></nav>
  <div class="phead__grid">
    <div><p class="eyebrow"><span class="idx">A</span>Kurslar</p><h1 class="h1 split">Tildan <em>kasbgacha.</em></h1></div>
    <div class="phead__r">
      <p class="lead reveal">${til} til va ${kasb} kasb kursi — barchasi Chilonzordagi markazda. Narx, jadval va guruhlar haqida qoʻngʻiroq orqali maʼlumot beriladi.</p>
      <div class="tabs" role="tablist" aria-label="Yoʻnalish"><span class="tabs__pill" aria-hidden="true"></span>
        <button role="tab" aria-selected="true" data-filter="all">Hammasi <small>${COURSES.length}</small></button>
        <button role="tab" aria-selected="false" data-filter="til">Tillar <small>${til}</small></button>
        <button role="tab" aria-selected="false" data-filter="kasb">Kasb <small>${kasb}</small></button>
      </div>
    </div>
  </div>
</section>
<section class="wrap catgrid-wrap"><div class="cgrid" data-cgrid>${cards}</div></section>
${enrol()}`;
  return page({ title: "Kurslar", desc: "Greenwich Education kurslari: ingliz, rus, nemis, turk, xitoy tillari, buxgalteriya va 1C. Chilonzor tumani.", path: "/kurslar/", pageId: "catalogue", body, ctx });
}

/* ---------- COURSE DETAIL (one template, seven courses) ---------- */
export function course(c, ctx) {
  const others = COURSES.filter((o) => o.id !== c.id);
  const steps = STEPS.filter((s) => s.k !== "cert" || c.cert);
  const isLang = c.cat === "til";
  const explore = isLang
    ? `<div class="alpha" data-alpha>${c.letters.map(([l, w, t]) => `<button type="button" class="alpha__t" aria-label="${l} — ${w}, ${t}"><span class="alpha__f${zh(c)}">${l}</span><span class="alpha__b"><b class="${zh(c).trim()}">${w}</b><span>${t}</span></span></button>`).join("")}</div>
       <p class="alpha__hint">${c.id === "zh" ? "Ieroglifni bosing — pinyin va maʼnosi chiqadi." : "Harfni bosing — soʻz va tarjimasi chiqadi."}</p>`
    : `<div class="xtabs" role="tablist" aria-label="Namuna"><button role="tab" aria-selected="true" data-xtab="ledger">Buxgalteriya</button><button role="tab" aria-selected="false" data-xtab="onec">1C dasturi</button></div>
       <div data-xpanel="ledger">${ledgerWidget()}</div><div data-xpanel="onec" hidden>${onecWidget()}</div>`;

  const body = `
<section class="chero" style="${vars(c)}">
  <div class="wrap chero__in">
    <div class="chero__copy">
      <nav class="crumbs crumbs--on" aria-label="Breadcrumb"><a href="/">Bosh sahifa</a><span>/</span><a href="/kurslar/">Kurslar</a><span>/</span><span aria-current="page">${c.name}</span></nav>
      <p class="chero__tag" data-hero-in><i class="chero__sw"></i>${c.cat === "til" ? "Til kursi" : "Kasb kursi"} · Sentyabr qabuli ochiq</p>
      <h1 class="chero__h"><span class="ln"><span class="ln__i">${c.name}</span></span></h1>
      <p class="chero__lede" data-hero-in>${c.lede}</p>
      <div class="chero__cta" data-hero-in>
        <a class="btn btn--red btn--lg magnetic" href="#ariza" data-scroll><span class="btn__t">Shu kursga yozilish</span>${arrow}</a>
        <a class="btn btn--line btn--lg" href="tel:${SITE.phones[0].tel}"><span class="btn__t">${SITE.phones[0].label}</span></a>
      </div>
    </div>
    <div class="chero__vis" data-hero-in>${plate(c, ctx, { size: "hero" })}</div>
  </div>
  <div class="spec" aria-hidden="true"><div class="spec__row">${c.letters.map(([l, w]) => `<span class="spec__i"><b class="${zh(c).trim()}">${l}</b><small class="${zh(c).trim()}">${w}</small></span>`).join("")}</div></div>
</section>

<section class="cabout" style="${vars(c)}">
  <div class="wrap cabout__in">
    <div class="cabout__copy">
      <p class="eyebrow"><span class="idx">A</span>${isLang ? "Til bilan tanishuv" : "Kasb bilan tanishuv"}</p>
      <p class="cabout__fact split">${c.fact}</p>
    </div>
    <div class="cabout__x reveal">${explore}</div>
  </div>
</section>

${journey(steps, { compact: true, id: "yol", idx: "B", course: c })}

<section class="cinfo">
  <div class="wrap cinfo__in">
    <div><p class="eyebrow"><span class="idx">C</span>Tafsilotlar</p><h2 class="h2 split">Bilish kerak <em>boʻlgan hammasi.</em></h2></div>
    <div class="cinfo__card reveal">
      <dl class="facts">
        <div><dt>Kurs</dt><dd>${c.name}</dd></div>
        <div><dt>Qabul</dt><dd>Sentyabr oyi uchun ochiq</dd></div>
        <div><dt>Manzil</dt><dd>${SITE.district}, Toshkent</dd></div>
        ${c.cert ? `<div><dt>Yakunda</dt><dd>Sertifikat</dd></div>` : ""}
        ${courseFacts(c)}
      </dl>
      <div class="cinfo__call">
        <p>${DEMO.on ? "Joy band qilish va bepul sinov darsi uchun administratorga qoʻngʻiroq qiling." : "Narx, dars jadvali, guruhlar va darajalar haqida administrator aytib beradi."}</p>
        <div class="cinfo__tels">${SITE.phones.map((p) => `<a href="tel:${p.tel}">${p.label}</a>`).join("")}</div>
      </div>
    </div>
  </div>
</section>

${courseDemo(c, ctx)}

<section class="cmore">
  <div class="wrap">
    <div class="cmore__head"><p class="eyebrow"><span class="idx">${DEMO.on ? "F" : "D"}</span>Boshqa kurslar</p><a class="link-ar" href="/kurslar/">Barchasi</a></div>
    <div class="cmore__row">${others.map((o) => `<a class="mini" href="${courseUrl(o)}">${plate(o, ctx, { size: "mini" })}<span class="mini__t"><b>${o.name}</b><span>${o.code}</span></span></a>`).join("")}</div>
  </div>
</section>

${enrol(c.id, `${c.name} — <em>Sentyabr qabuli.</em>`)}`;
  return page({ title: `${c.name} kursi`, desc: `${c.name} kursi — Greenwich Education, ${SITE.district}. ${c.lede} Sentyabr qabuli ochiq.`, path: courseUrl(c), pageId: `course-${c.id}`, body, ctx, theme: "is-course" });
}

export function notFound(ctx) {
  const body = `<section class="phead wrap nf"><p class="eyebrow"><span class="idx">?</span>404</p><h1 class="h1">Bu sahifa <em>topilmadi.</em></h1><p class="lead">Ehtimol, havola eskirgan. Bosh sahifadan yoki kurslar roʻyxatidan davom eting.</p><div class="hero__cta"><a class="btn btn--navy btn--lg" href="/"><span class="btn__t">Bosh sahifa</span>${arrow}</a><a class="btn btn--ghost btn--lg" href="/kurslar/"><span class="btn__t">Kurslar</span></a></div></section>`;
  return page({ title: "Sahifa topilmadi", desc: "Sahifa topilmadi.", path: "/404", pageId: "nf", body, ctx });
}
