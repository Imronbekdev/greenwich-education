import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import { COURSES } from "./data.js";

gsap.registerPlugin(ScrollTrigger, Flip, SplitText);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
const isDesk = () => innerWidth > 1024;
const PAGE = document.body.dataset.page || "";
const IS_HOME = PAGE === "home";
const byId = (id) => COURSES.find((c) => c.id === id);
let FROM_NAV = false;
try { FROM_NAV = !!sessionStorage.getItem("gw-nav"); sessionStorage.removeItem("gw-nav"); } catch (e) {}

$$(".roll").forEach((r) => (r.innerHTML = `<span data-t="${r.dataset.t}">${r.textContent}</span>`));

/* ---------------- Smooth scroll ---------------- */
let lenis = null;
if (!RM) {
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const hdrH = () => $(".hdr__in").offsetHeight;
function scrollToTarget(sel, immediate) {
  const el = typeof sel === "string" ? $(sel) : sel;
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -hdrH() + 1, duration: immediate ? 0 : 1.4, immediate });
  else el.scrollIntoView();
}
const lockScroll = (on) => { if (lenis) on ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = on ? "hidden" : ""; };

/* ---------------- Header ---------------- */
const hdr = $("[data-hdr]"), mm = $(".mmenu"), burger = $(".burger");
const progS = $(".prog s"), mbar = $("[data-mbar]");
let lastY = 0;
function onScroll() {
  const y = scrollY;
  hdr.classList.toggle("is-scrolled", y > 40);
  if (!hdr.classList.contains("mega-open") && !mm.classList.contains("is-open")) hdr.classList.toggle("is-hidden", y > lastY && y > 400);
  lastY = y;
  const max = document.documentElement.scrollHeight - innerHeight;
  progS.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
  mbar.classList.toggle("is-on", y > innerHeight * 0.6 && !mm.classList.contains("is-open") && !nearForm());
}
const formEl = $("#ariza");
const nearForm = () => { if (!formEl) return false; const r = formEl.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
addEventListener("scroll", onScroll, { passive: true });

// Mega menu
const megaBtn = $("[data-mega-btn]");
let megaT;
function setMega(open) {
  hdr.classList.toggle("mega-open", open);
  megaBtn.setAttribute("aria-expanded", open);
  if (open && !$(".mp.is-on")) previewMega("en");
}
function previewMega(id) {
  $$(".mp").forEach((m) => m.classList.toggle("is-on", m.dataset.mp === id));
  $$("[data-mega-item]").forEach((a) => a.classList.toggle("is-active", a.dataset.megaItem === id));
}
megaBtn.addEventListener("click", () => setMega(!hdr.classList.contains("mega-open")));
if (FINE) {
  megaBtn.addEventListener("mouseenter", () => { clearTimeout(megaT); megaT = setTimeout(() => setMega(true), 90); });
  hdr.addEventListener("mouseleave", () => { clearTimeout(megaT); megaT = setTimeout(() => setMega(false), 200); });
  $(".mega").addEventListener("mouseenter", () => clearTimeout(megaT));
  $$(".nav__link:not([data-mega-btn])").forEach((a) => a.addEventListener("mouseenter", () => setMega(false)));
}
$$("[data-mega-item]").forEach((a) => { a.addEventListener("mouseenter", () => previewMega(a.dataset.megaItem)); a.addEventListener("focus", () => previewMega(a.dataset.megaItem)); });
document.addEventListener("click", (e) => { if (hdr.classList.contains("mega-open") && !hdr.contains(e.target)) setMega(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { setMega(false); closeMM(); } });

// Mobile menu
const mmTl = gsap.timeline({ paused: true, defaults: { ease: "expo.inOut" } })
  .to(".mmenu__bg i", { scaleY: 1, duration: 0.7, stagger: 0.06 })
  .to(".mm__item", { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "expo.out" }, "-=.25")
  .to(".mm__foot", { opacity: 1, duration: 0.5 }, "-=.4");
function openMM() { document.body.classList.add("mm-open"); mm.classList.add("is-open"); mm.setAttribute("aria-hidden", "false"); burger.setAttribute("aria-expanded", "true"); burger.setAttribute("aria-label", "Menyuni yopish"); hdr.classList.remove("is-hidden"); lockScroll(true); RM ? mmTl.progress(1) : mmTl.timeScale(1).play(); }
function closeMM() {
  if (!mm.classList.contains("is-open")) return;
  burger.setAttribute("aria-expanded", "false"); burger.setAttribute("aria-label", "Menyuni ochish"); lockScroll(false);
  const done = () => { mm.classList.remove("is-open"); mm.setAttribute("aria-hidden", "true"); document.body.classList.remove("mm-open"); };
  if (RM) { mmTl.progress(0); done(); } else { mmTl.timeScale(1.6).reverse(); mmTl.eventCallback("onReverseComplete", done); }
}
burger.addEventListener("click", () => (mm.classList.contains("is-open") ? closeMM() : openMM()));
const acc = $("[data-mm-acc]"), sub = $(".mm__sub");
acc.addEventListener("click", () => { const o = acc.getAttribute("aria-expanded") !== "true"; acc.setAttribute("aria-expanded", o); gsap.to(sub, { height: o ? "auto" : 0, duration: 0.6, ease: "expo.inOut" }); });

/* ---------------- Page transitions (crest curtain) ---------------- */
const curtain = $(".curtain"), Q = $$(".curtain .q");
const OUTX = [-100, 100, -100, 100], OUTY = [-100, -100, 100, 100];
function curtainOpen(d = 1) {
  return gsap.timeline({ onComplete: () => curtain.classList.add("is-idle") })
    .to(".curtain__mark", { opacity: 0, scale: 0.92, duration: 0.3, ease: "power2.in" })
    .to(Q, { duration: 1.05 * d, ease: "expo.inOut", stagger: 0.04, xPercent: (i) => OUTX[i], yPercent: (i) => OUTY[i] }, "-=.05");
}
function curtainClose() {
  curtain.classList.remove("is-idle");
  gsap.set(".curtain__mark", { opacity: 0, scale: 0.92 });
  return gsap.timeline()
    .fromTo(Q, { xPercent: (i) => OUTX[i], yPercent: (i) => OUTY[i] }, { xPercent: 0, yPercent: 0, duration: 0.75, ease: "expo.inOut", stagger: 0.04 })
    .to(".curtain__mark", { opacity: 1, scale: 1, duration: 0.3, ease: "power2.out" }, "-=.2");
}
function navigate(href) {
  setMega(false); closeMM();
  if (RM) { location.href = href; return; }
  try { sessionStorage.setItem("gw-nav", "1"); } catch (e) {}
  curtainClose().then(() => (location.href = href));
}
addEventListener("pageshow", (e) => { if (e.persisted) { curtain.classList.add("is-idle"); gsap.set(Q, { xPercent: (i) => OUTX[i], yPercent: (i) => OUTY[i] }); } });

document.addEventListener("click", (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest("a[href]");
  if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
  const href = a.getAttribute("href");
  if (/^(tel:|mailto:|https?:)/.test(href)) return;
  const url = new URL(href, location.href);
  if (url.origin !== location.origin) return;
  if (url.pathname === location.pathname) {
    if (!url.hash) return;
    e.preventDefault(); setMega(false);
    const wasOpen = mm.classList.contains("is-open"); closeMM();
    setTimeout(() => scrollToTarget(url.hash), wasOpen ? 450 : 0);
    return;
  }
  e.preventDefault(); navigate(url.pathname + url.hash);
});

/* ---------------- Hero (home) ---------------- */
const deck = $("[data-deck]");
const dcards = $$(".dcard");
const fan = [
  { x: -250, y: 40, r: -16, z: 0 }, { x: -150, y: -10, r: -9, z: 20 }, { x: -48, y: -36, r: -3, z: 40 },
  { x: 58, y: -30, r: 4, z: 60 }, { x: 160, y: 0, r: 10, z: 80 }, { x: 255, y: 52, r: 17, z: 100 },
];
const deckScale = () => (deck ? Math.min(1, deck.clientWidth / 820) : 1);
function placeDeck(animate) {
  if (!deck) return;
  if (!isDesk()) { gsap.set(dcards, { clearProps: "all" }); deck.scrollLeft = 0; return; }
  const s = deckScale();
  dcards.forEach((el, i) => {
    const f = fan[i] || fan[fan.length - 1];
    const to = { x: f.x * s, y: f.y * s, rotation: f.r, z: f.z, xPercent: -50, yPercent: -50, opacity: 1, rotationY: 0 };
    animate ? gsap.to(el, { ...to, duration: 1.3, ease: "expo.out", delay: 0.05 * i }) : gsap.set(el, to);
  });
}
if (deck) {
  dcards.forEach((el, i) => {
    const f = () => fan[i];
    el.addEventListener("mouseenter", () => { if (!isDesk() || RM) return; gsap.to(el, { y: f().y * deckScale() - 50, rotation: f().r * 0.4, z: 240, scale: 1.05, duration: 0.6, ease: "expo.out" }); gsap.to(dcards.filter((d) => d !== el), { opacity: 0.55, duration: 0.4 }); cursor.classList.add("is-on"); });
    el.addEventListener("mouseleave", () => { if (!isDesk() || RM) return; gsap.to(el, { y: f().y * deckScale(), rotation: f().r, z: f().z, scale: 1, duration: 0.8, ease: "expo.out" }); gsap.to(dcards, { opacity: 1, duration: 0.4 }); cursor.classList.remove("is-on"); });
    el.addEventListener("pointermove", (e) => { const b = el.getBoundingClientRect(); el.style.setProperty("--mx", `${((e.clientX - b.left) / b.width) * 100}%`); el.style.setProperty("--my", `${((e.clientY - b.top) / b.height) * 100}%`); });
  });
  if (FINE && !RM) {
    const rx = gsap.quickTo(deck, "rotationX", { duration: 0.9, ease: "power3" }), ry = gsap.quickTo(deck, "rotationY", { duration: 0.9, ease: "power3" });
    const cx = gsap.quickTo(".hero__copy", "x", { duration: 1.2, ease: "power3" });
    $(".hero").addEventListener("pointermove", (e) => { if (!isDesk()) return; const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5; ry(nx * 14); rx(-ny * 10); cx(nx * -10); });
  }
}
const rotWs = $$(".rot__w");
let rotI = 0, rotTimer;
function rotate() {
  const cur = rotWs[rotI]; rotI = (rotI + 1) % rotWs.length; const nxt = rotWs[rotI];
  gsap.to(cur, { yPercent: -100, opacity: 0, duration: 0.7, ease: "expo.inOut", onComplete: () => cur.classList.remove("is-on") });
  nxt.classList.add("is-on");
  gsap.fromTo(nxt, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.8, ease: "expo.inOut" });
}
function heroIntro() {
  const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
  tl.from(".hdr__in > *", { y: -20, opacity: 0, duration: 0.9, stagger: 0.05 }, 0);
  if ($(".hero")) {
    tl.from(".hero__h .ln__i", { yPercent: 110, duration: 1.3, stagger: 0.12 }, 0)
      .from("[data-hero-in]", { y: 28, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.25);
    if (isDesk()) {
      gsap.set(dcards, { x: 0, y: 260, rotation: 0, z: 0, xPercent: -50, yPercent: -50, rotationY: -70, opacity: 0 });
      tl.to(dcards, { opacity: 1, rotationY: 0, y: 40, duration: 0.8, stagger: { each: 0.05, from: "end" }, ease: "power3.out" }, 0.15).add(() => placeDeck(true), 0.65);
    } else tl.from(dcards, { y: 60, opacity: 0, duration: 1, stagger: 0.06 }, 0.3);
    tl.add(() => { rotTimer = setInterval(rotate, 2600); }, 1.2);
  }
  if ($(".chero")) {
    tl.from(".chero__h .ln__i", { yPercent: 110, duration: 1.3 }, 0)
      .from("[data-hero-in]", { y: 30, opacity: 0, duration: 1.1, stagger: 0.09 }, 0.15)
      .from(".spec__i", { y: 20, opacity: 0, duration: 0.9, stagger: 0.05 }, 0.4);
  }
  if ($(".phead")) tl.from(".phead .split .w, .phead .eyebrow, .phead .lead, .phead .tabs, .crumbs", { y: 30, opacity: 0, duration: 1, stagger: 0.06 }, 0.05);
  return tl;
}

// Glyph field
const canvas = $(".glyphs");
let heroVisible = true, scrollOff = 0;
if (canvas) {
  const ctx = canvas.getContext("2d");
  const GL = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").concat("Ж Я Ш Б Д Ф Ä Ö Ü ß Ç Ğ Ş İ 你 好 学 中 文 ʻ".split(" "));
  let parts = [], W = 0, H = 0, DPR = 1, mouse = { x: -999, y: -999 };
  const init = () => {
    DPR = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    const n = Math.round((W * H) / (isDesk() ? 15000 : 24000));
    parts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, d: 0.3 + Math.random() * 0.9, s: 14 + Math.random() * 34, ch: GL[(Math.random() * GL.length) | 0], vx: (Math.random() - 0.5) * 0.12, vy: -0.05 - Math.random() * 0.12, r: (Math.random() - 0.5) * 0.4, k: 0 }));
  };
  const draw = () => {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); ctx.clearRect(0, 0, W, H); ctx.textAlign = "center"; ctx.textBaseline = "middle";
    for (const p of parts) {
      if (!RM) { p.x += p.vx; p.y += p.vy; if (p.y < -40) { p.y = H + 40; p.x = Math.random() * W; } if (p.x < -40) p.x = W + 40; if (p.x > W + 40) p.x = -40; }
      const px = p.x + (mouse.x > -900 ? (mouse.x - W / 2) * -0.02 * p.d : 0), py = p.y - scrollOff * p.d * 0.5;
      const dist = Math.hypot(px - mouse.x, py - mouse.y); p.k += ((dist < 170 ? 1 - dist / 170 : 0) - p.k) * 0.08;
      const a = 0.05 + p.k * 0.55;
      ctx.save(); ctx.translate(px, py); ctx.rotate(p.r * (1 - p.k));
      ctx.font = `${p.k > 0.4 ? "italic " : ""}400 ${p.s * (1 + p.k * 0.5)}px "Noto Serif Display","GW Han",serif`;
      ctx.fillStyle = p.k > 0.55 ? `rgba(213,36,39,${a})` : `rgba(2,29,68,${a})`; ctx.fillText(p.ch, 0, 0); ctx.restore();
    }
  };
  const loop = () => { if (heroVisible && !document.hidden) draw(); requestAnimationFrame(loop); };
  $(".hero").addEventListener("pointermove", (e) => { const b = canvas.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  $(".hero").addEventListener("pointerleave", () => (mouse.x = mouse.y = -999));
  new IntersectionObserver(([en]) => (heroVisible = en.isIntersecting)).observe($(".hero"));
  canvas._init = init; canvas._start = () => { init(); draw(); requestAnimationFrame(loop); };
}

/* ---------------- Marquee ---------------- */
const marq = $("[data-marq]");
if (marq) {
  let x = 0, dir = -1, boost = 0, w = 0;
  const measure = () => (w = marq.firstElementChild.offsetWidth); measure(); addEventListener("resize", measure);
  if (lenis) lenis.on("scroll", (e) => { boost = Math.min(Math.abs(e.velocity) * 0.6, 14); dir = e.direction === 1 ? -1 : 1; });
  gsap.ticker.add(() => { if (RM) return; boost *= 0.92; x += dir * (0.6 + boost); if (x <= -w) x += w; if (x > 0) x -= w; marq.style.transform = `translate3d(${x}px,0,0)`; });
}

/* ---------------- Cursor label ---------------- */
const cursor = $(".cursor");
if (FINE) { const cx = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" }), cy = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" }); addEventListener("pointermove", (e) => { cx(e.clientX); cy(e.clientY); }); }

/* ---------------- Course index rows (home) with floating plate ---------------- */
const cfloat = $(".cfloat");
if (cfloat && FINE && !RM) {
  const fx = gsap.quickTo(cfloat, "x", { duration: 0.7, ease: "power3" }), fy = gsap.quickTo(cfloat, "y", { duration: 0.7, ease: "power3" });
  const rot = gsap.quickTo(cfloat, "rotation", { duration: 0.9, ease: "power3" });
  let lastX = 0;
  $$(".crow").forEach((row) => {
    row.addEventListener("mouseenter", () => { $$(".cfloat__p").forEach((p) => p.classList.toggle("is-on", p.dataset.float === row.dataset.row)); cfloat.classList.add("is-on"); });
    row.addEventListener("mouseleave", () => cfloat.classList.remove("is-on"));
  });
  $("[data-clist]").addEventListener("pointermove", (e) => { fx(e.clientX); fy(e.clientY); rot(Math.max(-8, Math.min(8, (e.clientX - lastX) * 0.4))); lastX = e.clientX; });
}

/* ---------------- Catalogue cards: tilt + spotlight ---------------- */
$$(".ccard").forEach((card) => {
  const inner = $(".ccard__in", card);
  card.addEventListener("pointermove", (e) => {
    const b = card.getBoundingClientRect(), px = (e.clientX - b.left) / b.width, py = (e.clientY - b.top) / b.height;
    card.style.setProperty("--mx", px * 100 + "%"); card.style.setProperty("--my", py * 100 + "%");
    if (FINE && !RM) inner.style.transform = `rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 10}deg)`;
  });
  card.addEventListener("pointerenter", () => FINE && cursor.classList.add("is-on"));
  card.addEventListener("pointerleave", () => { inner.style.transform = ""; cursor.classList.remove("is-on"); });
});

/* ---------------- Filters (home list + catalogue grid) ---------------- */
$$(".tabs").forEach((tabsEl) => {
  const tabs = $$("[data-filter]", tabsEl), pill = $(".tabs__pill", tabsEl);
  const scope = tabsEl.closest("section").parentElement;
  const items = () => $$("[data-clist] > *, [data-cgrid] > *", scope);
  const move = (b, anim) => { const to = { x: b.offsetLeft - 5, width: b.offsetWidth }; anim && !RM ? gsap.to(pill, { ...to, duration: 0.6, ease: "expo.out" }) : gsap.set(pill, to); };
  tabsEl._move = () => move($("[aria-selected=true]", tabsEl), false);
  tabs.forEach((t) => t.addEventListener("click", () => {
    tabs.forEach((b) => b.setAttribute("aria-selected", b === t)); move(t, true);
    const f = t.dataset.filter, els = items(), state = Flip.getState(els);
    els.forEach((c) => c.classList.toggle("is-out", f !== "all" && c.dataset.cat !== f));
    if (RM) return;
    Flip.from(state, { duration: 0.8, ease: "expo.inOut", absolute: true, stagger: 0.03,
      onEnter: (x) => gsap.fromTo(x, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.7, ease: "expo.out" }),
      onLeave: (x) => gsap.to(x, { opacity: 0, y: -20, duration: 0.45, ease: "expo.in" }),
      onComplete: () => ScrollTrigger.refresh() });
  }));
});

/* ---------------- Buxgalteriya va 1C: example tabs ---------------- */
$$("[data-xtab]").forEach((t) => t.addEventListener("click", () => {
  $$("[data-xtab]").forEach((b) => b.setAttribute("aria-selected", b === t));
  $$("[data-xpanel]").forEach((p) => (p.hidden = p.dataset.xpanel !== t.dataset.xtab));
  if (!RM) gsap.from(`[data-xpanel="${t.dataset.xtab}"]`, { y: 16, opacity: 0, duration: 0.6, ease: "expo.out" });
}));

/* ---------------- Alphabet tiles (language pages) ---------------- */
$$(".alpha__t").forEach((t) => t.addEventListener("click", () => {
  const on = !t.classList.contains("is-on"); t.classList.toggle("is-on", on); t.setAttribute("aria-pressed", on);
}));

/* ---------------- Ledger (accounting) ---------------- */
const fmt = (n) => n.toLocaleString("ru-RU").replace(/,/g, " ");
function tick(el, from, to) { const o = { v: from }; gsap.to(o, { v: to, duration: RM ? 0 : 0.9, ease: "power3.out", onUpdate: () => (el.textContent = fmt(Math.round(o.v))) }); }
const LW = $("[data-ledger]");
if (LW) {
  const OPS = [{ d: "Kassa", k: "Ustav kapitali", v: 500000 }, { d: "Tovarlar", k: "Kassa", v: 200000 }, { d: "Ish haqi boʻyicha qarz", k: "Kassa", v: 150000 }];
  let sd = 0, sk = 0;
  $$(".lw__ops button", LW).forEach((b) => b.addEventListener("click", () => {
    const op = OPS[+b.dataset.op];
    const mk = (n) => { const li = document.createElement("li"); li.innerHTML = `<span>${n}</span><b>${fmt(op.v)}</b>`; return li; };
    const dl = mk(op.d), kl = mk(op.k); $("[data-lw-d]", LW).append(dl); $("[data-lw-k]", LW).append(kl);
    const eq = $("[data-lw-eq]", LW); eq.classList.remove("is-ok");
    if (!RM) { const r = b.getBoundingClientRect(); [dl, kl].forEach((el, i) => { const t = el.getBoundingClientRect(); gsap.from(el, { x: r.left - t.left, y: r.top - t.top, opacity: 0, scale: 0.8, duration: 0.8, delay: i * 0.12, ease: "expo.out" }); }); }
    tick($("[data-lw-sd]", LW), sd, sd + op.v); tick($("[data-lw-sk]", LW), sk, sk + op.v); sd += op.v; sk += op.v;
    setTimeout(() => { eq.classList.add("is-ok"); $("[data-lw-ok]", LW).textContent = `Balans ✓ ${fmt(sd)} = ${fmt(sk)}`; }, RM ? 0 : 950);
  }));
  $("[data-lw-reset]", LW).addEventListener("click", () => { $("[data-lw-d]", LW).innerHTML = ""; $("[data-lw-k]", LW).innerHTML = ""; sd = sk = 0; $("[data-lw-sd]", LW).textContent = "0"; $("[data-lw-sk]", LW).textContent = "0"; $("[data-lw-eq]", LW).classList.remove("is-ok"); $("[data-lw-ok]", LW).textContent = "Operatsiyani tanlang"; });
}

/* ---------------- 1C flow ---------------- */
const OC = $("[data-onec]");
if (OC) {
  const OPS = [
    { a: "Kassaga 300 000 soʻm tushdi", b: "Kassa kirim orderi", c: "Dt Kassa — Kt Xaridorlar bilan hisob-kitob · 300 000" },
    { a: "Yetkazib beruvchiga 120 000 soʻm toʻlandi", b: "Toʻlov topshiriqnomasi", c: "Dt Yetkazib beruvchi — Kt Bank · 120 000" },
  ];
  const steps = $$("[data-oc-step]", OC);
  const run = (op) => {
    steps.forEach((s) => s.classList.remove("is-on"));
    [["a", 0], ["b", 1], ["c", 2]].forEach(([k, i]) => setTimeout(() => { $(`[data-oc-${k}]`, OC).textContent = op[k]; steps[i].classList.add("is-on"); if (!RM) gsap.fromTo(steps[i], { x: -16, opacity: 0.3 }, { x: 0, opacity: 1, duration: 0.6, ease: "expo.out" }); }, RM ? 0 : i * 450));
  };
  $$("[data-oc]", OC).forEach((b) => b.addEventListener("click", () => run(OPS[+b.dataset.oc])));
  $("[data-oc-reset]", OC).addEventListener("click", () => { steps.forEach((s) => s.classList.remove("is-on")); ["a", "b", "c"].forEach((k) => ($(`[data-oc-${k}]`, OC).textContent = "—")); });
}

/* ---------------- Feedback carousel (students / teachers) ---------------- */
const FB = $("#fikrlar");
if (FB) {
  const tabsEl = $(".fb__tabs", FB), pill = $(".tabs__pill", tabsEl), DUR = 7;
  let panel = $("[data-fb]:not([hidden])", FB), idx = 0, timer = null, paused = false;
  const bar = () => $(".fb__bar i", panel);
  const show = (i, user) => {
    const slides = $$("[data-fb-slide]", panel), ths = $$("[data-fb-go]", panel);
    i = (i + slides.length) % slides.length; if (i === idx && !user) return;
    const from = slides[idx], to = slides[i];
    ths.forEach((t, k) => { t.classList.toggle("is-on", k === i); t.setAttribute("aria-pressed", k === i); });
    if (from !== to) {
      from.classList.remove("is-on"); from.hidden = true; to.hidden = false; to.classList.add("is-on");
      if (!RM) gsap.timeline().fromTo($("blockquote", to), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out" })
        .fromTo($(".fb__q", to), { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: "back.out(2)" }, 0)
        .fromTo($("figcaption", to), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "expo.out" }, 0.12);
    }
    idx = i; run();
  };
  const run = () => {
    clearTimeout(timer); if (RM) return;
    gsap.killTweensOf(bar()); gsap.fromTo(bar(), { scaleX: 0 }, { scaleX: 1, duration: DUR, ease: "none", paused });
    timer = setTimeout(() => { if (!paused) show(idx + 1); else run(); }, DUR * 1000);
  };
  $$("[data-fb-go]", FB).forEach((b) => b.addEventListener("click", () => show(+b.dataset.fbGo, true)));
  $$("[data-fb-tab]", FB).forEach((t) => t.addEventListener("click", () => {
    $$("[data-fb-tab]", FB).forEach((b) => b.setAttribute("aria-selected", b === t));
    if (!RM) gsap.to(pill, { x: t.offsetLeft - 5, width: t.offsetWidth, duration: 0.6, ease: "expo.out" }); else gsap.set(pill, { x: t.offsetLeft - 5, width: t.offsetWidth });
    $$("[data-fb]", FB).forEach((p) => (p.hidden = p.dataset.fb !== t.dataset.fbTab));
    panel = $(`[data-fb="${t.dataset.fbTab}"]`, FB); idx = $$("[data-fb-slide]", panel).findIndex((s) => !s.hidden); show(0, true);
    if (!RM) gsap.from($$(".fb__th", panel), { y: 14, opacity: 0, stagger: 0.04, duration: 0.6, ease: "expo.out" });
  }));
  const box = $(".fb__box", FB);
  box.addEventListener("pointerenter", () => { paused = true; gsap.getTweensOf(bar()).forEach((tw) => tw.pause()); });
  box.addEventListener("pointerleave", () => { paused = false; gsap.getTweensOf(bar()).forEach((tw) => tw.resume()); });
  ScrollTrigger.create({ trigger: FB, start: "top 70%", once: true, onEnter: run });
}

/* ---------------- Demo: placeholder links, counters ---------------- */
$$("[data-demo-link]").forEach((b) => b.addEventListener("click", () => say(`Demo: ${b.dataset.demoLink} havolasi markazning haqiqiy sahifasi bilan almashtiriladi`)));
$$("[data-count]").forEach((el) => {
  const to = +el.dataset.count; el.textContent = RM ? fmt(to) : "0";
  if (!RM) ScrollTrigger.create({ trigger: el, start: "top 92%", once: true, onEnter: () => tick(el, 0, to) });
});

/* ---------------- Copy phone ---------------- */
const toast = $(".toast"); let toastT;
const say = (m) => { toast.textContent = m; toast.classList.add("is-on"); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove("is-on"), 2200); };
$$("[data-copy]").forEach((b) => b.addEventListener("click", async () => { try { await navigator.clipboard.writeText(b.dataset.copy); say(`Nusxa olindi: ${b.dataset.copy}`); } catch { say(`Raqam: ${b.dataset.copy}`); } }));

/* ---------------- Enrolment form ---------------- */
const form = $("[data-form]");
if (form) {
  const fName = $("#f-name"), fTel = $("#f-tel");
  let chosen = $(".chip[aria-pressed=true]")?.dataset.chip || null;
  const select = (id) => { chosen = id; $$(".chip").forEach((c) => c.setAttribute("aria-pressed", c.dataset.chip === id)); $(".chips").classList.remove("is-err"); };
  $$(".chip").forEach((c) => c.addEventListener("click", () => { select(c.dataset.chip); if (!RM) gsap.fromTo(c, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: "elastic.out(1,.4)" }); }));
  const mask = (v) => { let d = v.replace(/\D/g, ""); while (d.length > 9 && d.startsWith("998")) d = d.slice(3); if (d.length === 12 && d.startsWith("998")) d = d.slice(3); d = d.slice(0, 9); const p = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean); return "+998" + (p.length ? " " + p.join(" ") : " "); };
  fTel.addEventListener("focus", () => { if (!fTel.value) fTel.value = "+998 "; });
  fTel.addEventListener("blur", () => { if (fTel.value.trim() === "+998") fTel.value = ""; });
  fTel.addEventListener("input", () => { fTel.value = mask(fTel.value); validate(fTel, true); });
  fName.addEventListener("input", () => validate(fName, true));
  function validate(el, soft) {
    const fld = el.closest(".fld"), ok = el === fTel ? fTel.value.replace(/\D/g, "").length === 12 : el.value.trim().length >= 2;
    fld.classList.toggle("is-ok", ok); if (!soft || fld.classList.contains("is-err")) fld.classList.toggle("is-err", !ok);
    el.setAttribute("aria-invalid", !ok); el.setAttribute("aria-describedby", el === fTel ? "e-tel" : "e-name"); return ok;
  }
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const a = validate(fName), b = validate(fTel), c = !!chosen; $(".chips").classList.toggle("is-err", !c);
    if (!(a && b && c)) { (!a ? fName : !b ? fTel : $(".chip")).focus(); return; }
    const btn = $("button[type=submit]", form), line = $(".btn__line", btn); btn.disabled = true;
    const name = fName.value.trim().split(" ")[0], course = byId(chosen).name;
    const endpoint = window.GW_FORM_ENDPOINT; // set when Greenwich chooses a destination (CRM, Telegram bot)
    let sent = false;
    if (endpoint) { try { const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: fName.value.trim(), phone: fTel.value, course }) }); sent = r.ok; } catch (err) {} }
    gsap.fromTo(line, { width: "0%" }, { width: "100%", duration: RM ? 0 : 0.8, ease: "power2.inOut", onComplete: () => {
      $("[data-ok-title]").textContent = `Rahmat, ${name}!`;
      $("[data-ok-text]").textContent = (sent || $("[data-tg-body]")) ? `“${course}” kursiga arizangiz yuborildi. Administrator siz bilan bogʻlanadi.` : `Yakuniy qadam: qoʻngʻiroq qiling va administratorga “${course}” kursini ayting.`;
      const tgb = $("[data-tg-body]");
      if (tgb) { tgb.textContent = `Ism: ${fName.value.trim()}\nTelefon: ${fTel.value}\nKurs: ${course}\nManba: sayt (${location.pathname})`; $("[data-tg-time]").textContent = new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }); }
      form.classList.add("is-done");
      if (!RM) { const ci = $(".form__ok circle"), pa = $(".form__ok path"); [ci, pa].forEach((s) => { const L = s.getTotalLength(); gsap.set(s, { strokeDasharray: L, strokeDashoffset: L }); }); gsap.timeline().to(ci, { strokeDashoffset: 0, duration: 0.8, ease: "power2.inOut" }).to(pa, { strokeDashoffset: 0, duration: 0.5 }, "-=.2").from(".form__ok > :not(svg)", { y: 16, opacity: 0, stagger: 0.06, duration: 0.7, ease: "expo.out" }, "-=.3"); }
    } });
  });
  $("[data-form-reset]").addEventListener("click", () => { form.classList.remove("is-done"); const btn = $("button[type=submit]", form); btn.disabled = false; gsap.set($(".btn__line", btn), { width: 0 }); });
}

/* ---------------- Magnetic buttons ---------------- */
if (FINE && !RM) $$(".magnetic").forEach((b) => {
  const xt = gsap.quickTo(b, "x", { duration: 0.6, ease: "elastic.out(1,.4)" }), yt = gsap.quickTo(b, "y", { duration: 0.6, ease: "elastic.out(1,.4)" });
  b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); xt((e.clientX - r.left - r.width / 2) * 0.25); yt((e.clientY - r.top - r.height / 2) * 0.35); });
  b.addEventListener("pointerleave", () => { xt(0); yt(0); });
});

/* ---------------- Scroll choreography ---------------- */
function setupScroll() {
  if ($(".hero") && !RM) gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true, onUpdate: (s) => (scrollOff = s.progress * 400) } })
    .to(".deck", { yPercent: -18, ease: "none" }, 0).to(".hero__copy", { yPercent: 12, opacity: 0.2, ease: "none" }, 0);
  if ($(".chero") && !RM) gsap.to(".chero__vis", { yPercent: -10, ease: "none", scrollTrigger: { trigger: ".chero", start: "top top", end: "bottom top", scrub: true } });

  $$(".split").forEach((h) => {
    const sp = new SplitText(h, { type: "lines", mask: "lines", linesClass: "w", aria: /^H\d$/.test(h.tagName) ? "auto" : "none" });
    if (RM || h.closest(".phead")) return;
    gsap.from(sp.lines, { yPercent: 110, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 85%" } });
  });
  if (!RM) {
    $$(".reveal").forEach((el) => gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 90%" } }));
    $$("main .eyebrow").forEach((el) => { if (el.closest(".phead,.chero")) return; gsap.from(el, { x: -16, opacity: 0, duration: 0.9, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%" } }); });
    if ($(".crow")) gsap.from(".crow", { y: 40, opacity: 0, duration: 1, stagger: 0.06, ease: "expo.out", scrollTrigger: { trigger: ".clist", start: "top 82%" } });
    if ($(".ccard")) gsap.from(".ccard", { y: 70, opacity: 0, duration: 1.1, stagger: 0.07, ease: "expo.out", scrollTrigger: { trigger: ".cgrid", start: "top 85%" } });
    if ($(".mini")) gsap.from(".mini", { y: 40, opacity: 0, duration: 1, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: ".cmore__row", start: "top 88%" } });
    if ($(".alpha__t")) gsap.from(".alpha__t", { y: 30, opacity: 0, duration: 0.9, stagger: 0.06, ease: "expo.out", clearProps: "transform,opacity", scrollTrigger: { trigger: ".alpha", start: "top 85%" } });
    if ($(".reveal-clip")) gsap.from(".reveal-clip", { clipPath: "inset(16% 16% 16% 16%)", duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".reveal-clip", start: "top 80%" } });
  }
  const fw = $("[data-ftr-word]");
  fw.innerHTML = fw.textContent.split("").map((ch) => `<span>${ch}</span>`).join("");
  if (!RM) gsap.from("[data-ftr-word] span", { yPercent: 100, opacity: 0, duration: 1.2, stagger: 0.04, ease: "expo.out", scrollTrigger: { trigger: fw, start: "top 95%" } });

  setupJourney();
}

/* ---------------- Journey: the A → Z handwriting line ---------------- */
function setupJourney() {
  const sec = $(".journey"); if (!sec) return;
  const track = $("[data-jtrack]", sec), pen = $("[data-jpen]", sec), sts = $$("[data-jst]", sec);
  const inks = $$("[data-jink]", sec), line = $("[data-jline]", sec);
  const W = +getComputedStyle(track).getPropertyValue("--w");
  const xs = sts.map((s) => parseFloat(s.style.getPropertyValue("--x")) / 100);
  // A outline → line → Z outline, drawn in sequence; share of the scroll each part gets
  const parts = inks.map((el) => {
    const L = el.getTotalLength(), m = /translate\(([-\d.]+)[ ,]+([-\d.]+)\)/.exec(el.getAttribute("transform") || "");
    el.style.strokeDasharray = L; el.style.strokeDashoffset = L;
    return { el, L, dx: m ? +m[1] : 0, dy: m ? +m[2] : 0, w: el === line ? 0.8 : 0.1 };
  });
  const LL = line.getTotalLength();
  const lut = []; for (let i = 0; i <= 400; i++) lut.push(line.getPointAtLength((LL * i) / 400).x / W);
  const setP = (p) => {
    let acc = 0, active = 0;
    const locals = parts.map((pt, i) => { const l = Math.max(0, Math.min(1, (p - acc) / pt.w)); acc += pt.w; if (l > 0) active = i; return l; });
    parts.forEach((pt, i) => {
      pt.el.style.strokeDashoffset = pt.L * (1 - locals[i]);
      pt.el.classList.toggle("is-full", locals[i] >= 1 && pt.el !== line);
      if (pt.el === line) { const xNow = locals[i] > 0 ? lut[Math.round(locals[i] * 400)] : -1; sts.forEach((s, k) => s.classList.toggle("is-on", xNow >= xs[k] - 0.015)); }
    });
    const pa = parts[active], q = pa.el.getPointAtLength(pa.L * locals[active]);
    pen.setAttribute("cx", q.x + pa.dx); pen.setAttribute("cy", q.y + pa.dy);
    return q.x + pa.dx;
  };
  ScrollTrigger.matchMedia({
    "(min-width: 1025px)": () => {
      if (RM) { setP(1); return; }
      const view = $(".journey__view", sec);
      const dist = () => Math.max(0, track.offsetWidth - view.clientWidth);
      const st = ScrollTrigger.create({ trigger: sec, start: "top top", end: () => "+=" + (dist() + innerHeight * 0.8), pin: $(".journey__pin", sec), scrub: 0.8, invalidateOnRefresh: true,
        onUpdate: (s) => { const hx = setP(s.progress) * (track.offsetWidth / W); gsap.set(track, { x: Math.max(-dist(), Math.min(0, -(hx - view.clientWidth * 0.58))) }); } });
      setP(0);
      return () => st.kill();
    },
    "(max-width: 1024px)": () => {
      if (RM) { sts.forEach((s) => s.classList.add("is-on")); return; }
      sts.forEach((s) => ScrollTrigger.create({ trigger: s, start: "top 75%", onEnter: () => s.classList.add("is-on"), onLeaveBack: () => s.classList.remove("is-on") }));
      ScrollTrigger.create({ trigger: $(".journey__view", sec), start: "top 70%", end: "bottom 70%", scrub: true, onUpdate: (s) => sec.style.setProperty("--vp", s.progress) });
    },
  });
}

/* ---------------- Boot ---------------- */
function boot() {
  canvas && canvas._start();
  setupScroll();
  $$(".tabs").forEach((t) => t._move && t._move());
  document.body.classList.remove("is-loading");
  const hash = location.hash && $(location.hash) ? location.hash : null;
  const after = () => { if (hash) setTimeout(() => scrollToTarget(hash), 200); };
  if (RM) { curtain.classList.add("is-idle"); placeDeck(false); after(); return; }
  if (FROM_NAV) { gsap.set(".curtain__mark", { opacity: 1, scale: 1 }); curtainOpen(0.85); heroIntro(); after(); return; }
  if (IS_HOME && !hash) {
    gsap.set(".curtain__mark", { opacity: 0, scale: 0.9 });
    gsap.timeline().to(".curtain__mark", { opacity: 1, scale: 1, duration: 0.6, ease: "expo.out" }).add(() => curtainOpen(), "+=.3").add(() => heroIntro(), "+=.45");
  } else { curtainOpen(0.8); heroIntro(); after(); }
}
let rz;
addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { canvas && canvas._init(); placeDeck(false); $$(".tabs").forEach((t) => t._move && t._move()); ScrollTrigger.refresh(); }, 150); });
(document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve()).then(boot);
setTimeout(() => { if (!curtain.classList.contains("is-idle") && !gsap.isTweening(Q)) { curtain.classList.add("is-idle"); gsap.set(Q, { xPercent: (i) => OUTX[i], yPercent: (i) => OUTY[i] }); placeDeck(false); } }, 6000);
