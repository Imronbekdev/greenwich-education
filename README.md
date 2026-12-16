# Greenwich Education — website

The official website of Greenwich Education (Chilonzor, Tashkent). It is a static multi-page site with no backend, deployed on Vercel.

## Pages

- `/` — home: hero, course index, the A → Z learning journey, Buxgalteriya & 1C, centre, enrolment
- `/kurslar/` — all courses
- `/kurslar/<slug>/` — one template, six course pages:
  - `ingliz-tili`, `rus-tili`, `nemis-tili`, `turk-tili`, `xitoy-tili`
  - `buxgalteriya-1c` — Buxgalteriya and 1C are one offering, as on the official poster

## Edit content

All content lives in **`src/data.js`**: courses, phones, district, admissions line. It holds only confirmed facts. To add something new (a price, schedule or address), add it there and rebuild.

Course images go in `public/img/courses/<slug>.webp`. They are picked up automatically and replace the illustrated plate; see `docs/VISUAL-ASSETS.md`.

## Brand rule

Every page frame (header, heroes, buttons, footer, forms) uses only the official navy `#021D44`, red `#D52427` and white, with the crest's gold as a rare accent. Each course has its own colour, but only *inside* its course plate and specimen strip, so courses stay recognisable without breaking the brand.

## Develop

```bash
npm install
npm run build      # renders every page into dist/
npm run dev        # build + local server on http://localhost:4321
```

## Stack

- **Pages:** HTML rendered at build time from `src/pages.js` and `src/templates.js`
- **Motion:** GSAP (ScrollTrigger, Flip, SplitText) and Lenis smooth scroll, bundled with esbuild. Everything is disabled under "reduce motion".
- **Fonts (self-hosted):** Noto Serif Display, Commissioner, and a Noto Serif SC subset. All three were checked for the Uzbek ʻ/ʼ, Cyrillic and Chinese characters the site uses.

## Deploy

`vercel.json` tells Vercel to run `npm run build` and serve `dist/`. Pushing to `main` deploys.

## Enrolment form

There is no backend yet. After validation, the form asks the visitor to call and shows both numbers. When Greenwich chooses a destination (CRM or Telegram bot), set `window.GW_FORM_ENDPOINT` and the form will POST `{ name, phone, course }` there.

## Demo content (branch `demo`)

`src/demo.js` holds every sample value shown to the owner: address, hours, Telegram/Instagram, prices, schedule, teachers, results, reviews and FAQ. Each demo block on the page carries a yellow **Namuna** badge, and a small "Demo" label stays in the corner.

- Replace the values in `src/demo.js` with real data from Greenwich, remove the `nm()` badges you no longer need, and set `DEMO.on = false` to hide anything not yet confirmed.
- Telegram and Instagram buttons only show a notice until real usernames are added.
- The enrolment form shows the Telegram message the administrator *would* receive; nothing is sent.
