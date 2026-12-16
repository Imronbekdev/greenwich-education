/* Course identity plates — one drawing system for all courses:
   a fine ground rhythm + one outlined signature glyph from the course's script + a single accent mark.
   Same stroke weights, same placement, same restraint; only the script and the accent change. */
const vb = 'viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"';
const glyph = (t, a, { x = 286, y = 230, size = 230, italic = false, han = false } = {}) =>
  `<text class="spin" x="${x}" y="${y}" text-anchor="end" font-family="${han ? "GW Han,serif" : "Noto Serif Display,serif"}"${italic ? ' font-style="italic"' : ""} font-size="${size}" fill="none" stroke="${a}" stroke-opacity=".55" stroke-width="1.2">${t}</text>`;
const rows = (step, op = 0.07, from = 40) => { let l = ""; for (let y = from; y < 400; y += step) l += `<line x1="0" y1="${y}" x2="300" y2="${y}" stroke="#fff" stroke-opacity="${op}"/>`; return l; };

export function pattern(c) {
  const a = c.acc;
  switch (c.pat) {
    case "lines": // English: the ruled exercise page
      return `<svg ${vb}>${rows(26, 0.08, 34)}<line x1="40" y1="0" x2="40" y2="400" stroke="${a}" stroke-opacity=".7"/>${glyph("Aa", a, { italic: true })}</svg>`;
    case "constr": // Russian: constructivist diagonal
      return `<svg ${vb}><polygon points="-20,250 340,70 340,118 -20,298" fill="${a}" fill-opacity=".12"/><circle cx="62" cy="76" r="26" fill="none" stroke="${a}" stroke-opacity=".7"/>${glyph("Ж", a)}</svg>`;
    case "bauhaus": // German: Bauhaus order
      return `<svg ${vb}><line x1="0" y1="250" x2="300" y2="250" stroke="#fff" stroke-opacity=".1"/><line x1="96" y1="0" x2="96" y2="400" stroke="#fff" stroke-opacity=".1"/><rect x="36" y="44" width="44" height="44" fill="${a}" fill-opacity=".9"/>${glyph("ß", a)}</svg>`;
    case "star": { // Turkish: eight-point star rhythm
      let s = "";
      [[52, 66], [118, 34], [52, 132]].forEach(([x, y]) => (s += `<g transform="translate(${x} ${y})" stroke="${a}" stroke-opacity=".6" fill="none"><rect x="-14" y="-14" width="28" height="28"/><rect x="-14" y="-14" width="28" height="28" transform="rotate(45)"/></g>`));
      return `<svg ${vb}>${s}${glyph("Ş", a)}</svg>`;
    }
    case "enso": // Chinese: brush circle + seal
      return `<svg ${vb}><path class="spin" d="M236 70c-30-26-92-23-118 19-25 39-5 97 40 111 46 14 94-16 99-62 3-25-7-46-21-58" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="10" stroke-linecap="round"/><rect x="40" y="46" width="40" height="40" fill="${a}"/><text x="60" y="75" text-anchor="middle" font-family="GW Han,serif" font-size="24" fill="#17191F">学</text></svg>`;
    case "ledger": { // Buxgalteriya va 1C: the T-account
      let g = ""; for (let x = 170; x <= 290; x += 24) for (let y = 236; y <= 330; y += 18) g += `<rect x="${x}" y="${y}" width="22" height="16" fill="none" stroke="#fff" stroke-opacity=".08"/>`;
      return `<svg ${vb}>${rows(32, 0.06, 40)}<line x1="150" y1="60" x2="150" y2="210" stroke="${a}" stroke-opacity=".75" stroke-width="1.5"/><line x1="40" y1="92" x2="260" y2="92" stroke="${a}" stroke-opacity=".75" stroke-width="1.5"/><text x="95" y="80" text-anchor="middle" font-family="Commissioner,sans-serif" font-size="12" font-weight="600" letter-spacing="2" fill="${a}">DEBET</text><text x="205" y="80" text-anchor="middle" font-family="Commissioner,sans-serif" font-size="12" font-weight="600" letter-spacing="2" fill="${a}">KREDIT</text>${g}<rect class="spin" x="218" y="272" width="46" height="16" fill="${a}" fill-opacity=".85"/></svg>`;
    }
  }
  return "";
}
