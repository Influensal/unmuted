/* Draws the signature waveform (STYLE_GUIDE.md section 4) once, as static SVG files in
   public/waves/, so pages load a small cached image instead of ~100 KB of inline paths
   each. One file per use (hero: 64 lines, close: 48) and theme (the colours are the
   --w1/--w2/--w3 tokens from app/globals.css). Run again after changing the shape:
     node scripts/make-waveforms.mjs */
import fs from "node:fs";

const THEMES = {
  dark: ["#b8743a", "#e9a464", "#f4d3a6"],
  light: ["#c69466", "#a8682f", "#6e4520"],
};
const W = 1600, H = 560;

function svg(lines, [w1, w2, w3]) {
  const cy = H / 2;
  let paths = "";
  for (let i = 0; i < lines; i++) {
    const t = i / (lines - 1);
    const offset = (t - 0.5) * 70;
    const phase = t * Math.PI * 2.4;
    const freq = 0.0085 + 0.0018 * Math.sin(t * 5);
    let d = "";
    for (let x = 0; x <= W; x += 10) {
      const env = Math.exp(-Math.pow((x - W * 0.52) / 430, 2));
      const amp = (40 + 150 * env) * (0.55 + 0.45 * Math.sin(t * Math.PI));
      const y = cy + offset * (1 - env * 0.6) + amp * Math.sin(x * freq + phase) * env;
      d += `${x === 0 ? "M" : "L"}${x} ${Math.round(y * 2) / 2}`;
    }
    const o = (0.12 + 0.5 * Math.sin(t * Math.PI)).toFixed(2);
    paths += `<path d="${d}" stroke-opacity="${o}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="${w1}" stop-opacity="0"/><stop offset=".35" stop-color="${w2}"/><stop offset=".55" stop-color="${w3}"/><stop offset=".75" stop-color="${w2}"/><stop offset="1" stop-color="${w1}" stop-opacity="0"/></linearGradient></defs><g fill="none" stroke="url(#g)" stroke-width="0.7">${paths}</g></svg>`;
}

for (const [name, lines] of [["hero", 64], ["close", 48]]) {
  for (const [theme, colors] of Object.entries(THEMES)) {
    const file = `public/waves/${name}-${theme}.svg`;
    fs.writeFileSync(file, svg(lines, colors));
    console.log(file, fs.statSync(file).size);
  }
}
