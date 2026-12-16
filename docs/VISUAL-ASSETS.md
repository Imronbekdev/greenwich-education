# Visual asset strategy

## Principle

The site must look like Greenwich, not like a stock template. So there are **no AI-generated people, classrooms or buildings**, and no fake teachers, students or facilities. Everything a visitor sees is one of three things:

1. **The illustrated course plates** (live now). One drawing system in `src/patterns.js`: a fine ground rhythm, one outlined signature glyph and one accent mark per course (Aa, Ж, ß, Ş, 学 with a seal, a Debet/Kredit T-account). They are drawn in code, so they stay sharp at any size and on brand.
2. **Typography and interactive graphics** (live now). The specimen strip, alphabet tiles, the ledger and 1C widgets, and the A → Z journey drawn from the real letterforms of the crest.
3. **Real photography from the centre** (to be supplied by the owner). This is the only photography the site should use.

## Photos to request from the owner

| Priority | Shot | Where it goes | File |
|---|---|---|---|
| 1 | The centre in Chilonzor: entrance and sign, then a classroom (empty is fine) | Home → Markaz section | `public/img/markaz.webp` |
| 2 | A real lesson in progress, from behind or at desk level, with consent | Course page plates | `public/img/courses/<slug>.webp` |
| 3 | The actual Buxgalteriya va 1C certificate (blank or with a name blurred) | Buxgalteriya va 1C page | `public/img/courses/buxgalteriya-1c.webp` |
| 4 | Teachers, only with written consent and real names | Future teachers section | not built yet |

**Format:** landscape 4:5 or 1:1, at least 1600 px on the long side, WebP at quality ~82. Natural light, no heavy filters. When a file is present, the build uses it automatically instead of the illustrated plate; when it is removed, the plate returns.

**Slugs:** `ingliz-tili`, `rus-tili`, `nemis-tili`, `turk-tili`, `xitoy-tili`, `buxgalteriya-1c`.

## Course colours

The course colours are a darker, brand-adjacent family, and they appear only inside the plate:

| Course | Plate | Accent |
|---|---|---|
| Ingliz tili | #16336F | #9DB4F0 |
| Rus tili | #5A1826 | #EBA3AF |
| Nemis tili | #22252C | #D9A23E |
| Turk tili | #0D4847 | #86D1C4 |
| Xitoy tili | #17191F | #E0533B |
| Buxgalteriya va 1C | #0A2550 | #D4A04A |

## Appendix: generated imagery (optional, not recommended now)

If the owner ever wants editorial still lifes before real photos exist, use objects only (a notebook, a pen, a dictionary, a calculator), never people or rooms, and keep to this palette. Each image must be labelled internally as illustrative. Real photos always replace them.
