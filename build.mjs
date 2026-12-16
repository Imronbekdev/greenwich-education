// Static site build: renders every page from src/data.js + templates, bundles JS, copies assets.
import fs from "node:fs";
import path from "node:path";
import { build } from "esbuild";
import { COURSES, SITE, courseUrl } from "./src/data.js";
import { home, catalogue, course, notFound } from "./src/pages.js";

const OUT = "dist";
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

// Copy public assets
fs.cpSync("public", OUT, { recursive: true });

// Which optional art-directed images exist? (public/img/courses/<slug>.webp, public/img/markaz.webp)
const images = new Set();
const walk = (dir, base = "") => {
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f), rel = base ? `${base}/${f}` : f;
    fs.statSync(p).isDirectory() ? walk(p, rel) : images.add(rel);
  }
};
walk("public/img");

const v = Date.now().toString(36);
const ctx = { images, v };
const write = (rel, html) => { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); };

write("index.html", home(ctx));
write("kurslar/index.html", catalogue(ctx));
for (const c of COURSES) write(`kurslar/${c.slug}/index.html`, course(c, ctx));
write("404.html", notFound(ctx));

// sitemap + robots
const urls = ["/", "/kurslar/", ...COURSES.map(courseUrl)];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${SITE.url}${u}</loc></url>`).join("")}</urlset>\n`);
write("robots.txt", `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);

await build({ entryPoints: ["src/main.js"], bundle: true, minify: true, format: "iife", target: "es2019", outfile: `${OUT}/app.js`, logLevel: "warning" });
await build({ entryPoints: ["src/app.css"], bundle: false, minify: true, outfile: `${OUT}/app.css`, logLevel: "warning" });

console.log(`Built ${urls.length + 1} pages · images: ${[...images].filter((i) => !i.endsWith("crest.webp")).join(", ") || "none (illustrated plates in use)"}`);
