#!/usr/bin/env node
// Generates the README's self-hosted SVGs (banner + project cards, dark and light).
// Usage: node scripts/build-cards.mjs   (no dependencies)
// Edit PROJECTS or THEMES below, re-run, commit the assets/ output.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');

// GitHub's image proxy blocks web fonts, so only system stacks.
const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, 'Liberation Mono', monospace`;
const CH = 0.6; // monospace advance width in em; textLength pins mono runs to this grid

const THEMES = {
  dark: {
    bg: '#0b0f14', panel: '#0f141b', inset: '#131a23', border: '#232e3a', dot: '#1c2633',
    text: '#e6edf3', muted: '#8b98a5', faint: '#6b7784',
    teal: '#2dd4bf', amber: '#f5b45a', coral: '#ff8a7a', sky: '#6cb6ff', glow: 0.22,
  },
  light: {
    bg: '#fbfbf9', panel: '#ffffff', inset: '#f6f8fa', border: '#d8dee4', dot: '#dde2e8',
    text: '#1f2328', muted: '#57606a', faint: '#6e7781',
    teal: '#0f766e', amber: '#b45309', coral: '#c2410c', sky: '#0969da', glow: 0.12,
  },
};

const PROJECTS = [
  {
    slug: 'evolvekit', name: 'EvolveKit', accent: 'teal',
    meta: 'TYPESCRIPT · APACHE-2.0',
    desc: ['Turns agent trajectories, tool failures and user', 'corrections into evidence-linked, reusable skills.'],
    label: 'HELD-OUT PREFERENCE TASKS · CLAUDE HAIKU',
    big: '0/18 → 17/18', caption: 'guards held at 12/12 in both arms',
    glyph: { kind: 'cells', n: 18, rows: [['base', 0], ['+skill', 17]] },
    tags: 'Fisher exact · Mantel–Haenszel · reversible promotion',
  },
  {
    slug: 'groundtruth', name: 'GroundTruth', accent: 'amber',
    meta: 'CLAUDE CODE PLUGIN · MIT',
    desc: ['Evidence-grounded multi-agent research for Claude', 'Code, with claim-level provenance.'],
    label: 'UNSUPPORTED-PREMISE DETECTION',
    big: '1/4 → 4/4 runs', caption: 'preliminary',
    glyph: { kind: 'cells', n: 4, rows: [['base', 1], ['plugin', 4]] },
    tags: 'primary sources · contradiction reconciliation',
  },
  {
    slug: 'measured-design', name: 'Measured Design', accent: 'coral',
    meta: 'NODE.JS · PLAYWRIGHT · MIT',
    desc: ['Verification-driven design engineering for agents:', 'UI changes are checked, then human-approved.'],
    label: 'VERIFICATION BEFORE APPROVAL',
    big: '6 tools', caption: '+ human approval gates',
    glyph: { kind: 'checks', items: ['computed CSS', 'accessibility', 'responsive', 'visual regression'] },
    tags: 'Claude Code · Codex · Cursor',
  },
  {
    slug: 'obsurve', name: 'Obsurve', accent: 'sky',
    meta: 'TYPESCRIPT · OPENTELEMETRY · MIT',
    desc: ['Deploy regression detective for OpenTelemetry:', 'which endpoint got slower, and which call did it.'],
    label: 'DEPLOY REGRESSION VERDICT',
    big: 'Mann–Whitney U', caption: '+ binomial and proportion tests',
    glyph: { kind: 'spans' },
    tags: 'critical path · fingerprinting · GenAI retry loops',
  },
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const svg = (w, h, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="t">` +
  `<title id="t">${esc(title)}</title>${body}</svg>\n`;
// A mono run with its width pinned, so layout math holds whatever monospace font the viewer has.
const mono = (x, y, size, str, attrs = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" textLength="${(str.length * size * CH).toFixed(1)}" lengthAdjust="spacingAndGlyphs" class="mono" ${attrs}>${esc(str)}</text>`;

// ---------- project card (520 × 298) ----------
function glyph(g, t, a, right, top) {
  if (g.kind === 'cells') {
    const size = g.n > 8 ? 8 : 14, gap = g.n > 8 ? 3 : 5, w = g.n * (size + gap) - gap;
    const x0 = right - w;
    return g.rows.map(([name, filled], r) => {
      const y = top + 14 + r * (size + 12);
      const cells = Array.from({ length: g.n }, (_, i) => i < filled
        ? `<rect x="${x0 + i * (size + gap)}" y="${y}" width="${size}" height="${size}" rx="2" fill="${a}"/>`
        : `<rect x="${x0 + i * (size + gap) + 0.5}" y="${y + 0.5}" width="${size - 1}" height="${size - 1}" rx="2" fill="none" stroke="${t.border}"/>`).join('');
      return `<text x="${x0 - 10}" y="${y + size - 1}" text-anchor="end" font-size="11" class="mono" fill="${t.faint}">${esc(name)}</text>${cells}`;
    }).join('');
  }
  if (g.kind === 'checks') {
    const x0 = right - 150;
    return g.items.map((s, i) => {
      const y = top + 12 + i * 16;
      return `<path d="M${x0} ${y - 4} l3.5 3.5 l6.5 -7" fill="none" stroke="${a}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
        `<text x="${x0 + 18}" y="${y}" font-size="11.5" class="mono" fill="${t.muted}">${esc(s)}</text>`;
    }).join('');
  }
  // spans: a tiny trace with the culprit span highlighted (illustrative shape, no data)
  const x0 = right - 150, w = 150;
  const spans = [[0, 1, 0], [0.03, 0.2, 0], [0.25, 0.15, 0], [0.42, 0.48, 1], [0.93, 0.07, 0]];
  return spans.map(([s, l, hot], i) => {
    const y = top + 8 + i * 12;
    return `<rect x="${(x0 + s * w).toFixed(1)}" y="${y}" width="${(l * w).toFixed(1)}" height="7" rx="2" fill="${hot ? a : t.faint}" opacity="${hot ? 1 : 0.45}"/>` +
      (hot ? `<text x="${(x0 + s * w - 8).toFixed(1)}" y="${y + 7}" text-anchor="end" font-size="10.5" class="mono" fill="${a}">critical path</text>` : '');
  }).join('');
}

function card(p, t, i) {
  const W = 520, H = 298, a = t[p.accent], pad = 28;
  const panelY = 154, panelH = 96;
  const style = `<style>.sans{font-family:${SANS}}.mono{font-family:${MONO}}</style>`;
  return svg(W, H, `${p.name}: ${p.desc.join(' ')} ${p.label}: ${p.big}`, style +
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="14" fill="${t.panel}" stroke="${t.border}"/>` +
    `<rect x="${pad}" y="0" width="40" height="3" rx="1.5" fill="${a}"/>` +
    mono(pad, 44, 11.5, `0${i + 1}`, `fill="${a}" font-weight="700"`) +
    mono(pad + 26, 44, 11.5, `/ ${p.meta}`, `fill="${t.muted}"`) +
    `<path d="M${W - pad - 10} ${34} h10 v10 M${W - pad} ${34} l-11 11" fill="none" stroke="${t.muted}" stroke-width="1.6" stroke-linecap="round"/>` +
    `<text x="${pad}" y="84" font-size="27" font-weight="700" letter-spacing="-0.3" class="sans" fill="${t.text}">${esc(p.name)}</text>` +
    p.desc.map((l, k) => `<text x="${pad}" y="${112 + k * 22}" font-size="16" class="sans" fill="${t.muted}">${esc(l)}</text>`).join('') +
    `<rect x="${pad}.5" y="${panelY}.5" width="${W - 2 * pad - 1}" height="${panelH - 1}" rx="10" fill="${t.inset}" stroke="${t.border}"/>` +
    mono(pad + 16, panelY + 24, 11, p.label, `fill="${t.faint}" font-weight="600"`) +
    mono(pad + 16, panelY + 60, 22, p.big, `fill="${t.text}" font-weight="700"`) +
    `<text x="${pad + 16}" y="${panelY + 82}" font-size="12" class="mono" fill="${a}">${esc(p.caption)}</text>` +
    glyph(p.glyph, t, a, W - pad - 16, panelY + 22) +
    `<text x="${pad}" y="${H - 24}" font-size="12.5" class="mono" fill="${t.faint}">${esc(p.tags)}</text>`);
}

// ---------- banner (1200 × 300) ----------
const TAGLINES = ['agent systems', 'LLM evaluation', 'research engineering'];
const SLOT = 3.6, TYPE = 1.2, HOLD = 1.7, ERASE = 0.35; // seconds
const CYCLE = SLOT * TAGLINES.length;
const pct = (s) => `${((s / CYCLE) * 100).toFixed(2)}%`;

function banner(t) {
  const W = 1200, H = 300, x0 = 64;
  const ts = 22, cw = ts * CH;               // tagline font size / char width
  const tx = x0 + 18 + 9 * cw;               // where typed text starts ("$ focus  " = 9 chars)
  const ty = 232;
  // Per-tagline typing: a clip rect slides right in character steps, then back.
  const kf = TAGLINES.map((s, i) => {
    const w = s.length * cw;
    return `@keyframes type${i}{0%{transform:translateX(0);animation-timing-function:steps(${s.length},end)}` +
      `${pct(TYPE)}{transform:translateX(${w}px)}${pct(TYPE + HOLD)}{transform:translateX(${w}px);animation-timing-function:steps(${s.length},end)}` +
      `${pct(TYPE + HOLD + ERASE)},100%{transform:translateX(0)}}` +
      `.type${i}{animation:type${i} ${CYCLE}s ${i * SLOT}s infinite both}`;
  }).join('');
  // One caret follows whichever tagline is being typed.
  const caretStops = TAGLINES.map((s, i) => {
    const w = s.length * cw, b = i * SLOT;
    return `${pct(b)}{transform:translateX(0);animation-timing-function:steps(${s.length},end)}${pct(b + TYPE)}{transform:translateX(${w}px)}` +
      `${pct(b + TYPE + HOLD)}{transform:translateX(${w}px);animation-timing-function:steps(${s.length},end)}${pct(b + TYPE + HOLD + ERASE)}{transform:translateX(0)}`;
  }).join('');
  const clips = TAGLINES.map((s, i) => {
    const w = s.length * cw;
    return `<clipPath id="c${i}"><rect class="type${i}" x="${(tx - w).toFixed(1)}" y="${ty - 24}" width="${w.toFixed(1)}" height="32"/></clipPath>`;
  }).join('');

  // Trace panel on the right: an agent run drawn as spans.
  const px = 776, py = 52, pw = 360, ph = 196, bx = px + 112, bw = pw - 112 - 20;
  const spans = [
    ['agent.run', 0, 1, 'faint'], ['plan', 0.02, 0.14, 'teal'], ['retrieve', 0.17, 0.22, 'teal'],
    ['tool.call', 0.41, 0.31, 'amber'], ['llm.judge', 0.74, 0.15, 'teal'], ['eval.score', 0.9, 0.1, 'teal'],
  ];
  const rows = spans.map(([name, s, l, c], i) => {
    const y = py + 58 + i * 22;
    return `<text x="${px + 18}" y="${y + 8}" font-size="12" class="mono" fill="${t.muted}">${name}</text>` +
      `<rect class="bar" style="animation-delay:${(0.25 + i * 0.14).toFixed(2)}s" x="${(bx + s * bw).toFixed(1)}" y="${y}" width="${(l * bw).toFixed(1)}" height="9" rx="2.5" fill="${t[c]}" ${c === 'faint' ? 'opacity="0.45"' : ''}/>`;
  }).join('');
  const ticks = [0.25, 0.5, 0.75].map((f) => `<line x1="${bx + f * bw}" y1="${py + 48}" x2="${bx + f * bw}" y2="${py + ph - 14}" stroke="${t.border}" stroke-dasharray="2 4"/>`).join('');

  const css = `.sans{font-family:${SANS}}.mono{font-family:${MONO}}` + kf +
    `@keyframes caret{${caretStops}100%{transform:translateX(0)}}.caret{animation:caret ${CYCLE}s infinite both}` +
    `@keyframes blink{50%{opacity:0}}.blink{animation:blink 1s steps(1) infinite}` +
    `@keyframes grow{from{transform:scaleX(0)}}.bar{transform-box:fill-box;transform-origin:left center;animation:grow .7s cubic-bezier(.2,.7,.2,1) both}` +
    `@keyframes sweep{from{transform:translateX(0);opacity:0}8%{opacity:.7}92%{opacity:.7}to{transform:translateX(${bw}px);opacity:0}}.head{animation:sweep 6s 1.4s linear infinite both}` +
    `@keyframes pulse{50%{opacity:.35}}.pulse{animation:pulse 2.4s ease-in-out infinite}` +
    `@media (prefers-reduced-motion:reduce){*{animation:none!important}.type0{transform:translateX(${TAGLINES[0].length * cw}px)}.caret{transform:translateX(${TAGLINES[0].length * cw}px)}.head{display:none}}`;

  const title = `Sahana Parasumanna Sridhar, Applied AI Engineer: ${TAGLINES.join(', ')}`;
  return svg(W, H, title,
    `<style>${css}</style><defs>` +
    `<pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1.2" fill="${t.dot}"/></pattern>` +
    `<radialGradient id="g1" cx="0.12" cy="0" r="0.75"><stop offset="0" stop-color="${t.teal}" stop-opacity="${t.glow}"/><stop offset="1" stop-color="${t.teal}" stop-opacity="0"/></radialGradient>` +
    `<radialGradient id="g2" cx="0.95" cy="1" r="0.6"><stop offset="0" stop-color="${t.amber}" stop-opacity="${t.glow * 0.6}"/><stop offset="1" stop-color="${t.amber}" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="fade" x1="0" x2="1"><stop offset="0.35" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0.25"/></linearGradient>` +
    `<mask id="m"><rect width="${W}" height="${H}" fill="url(#fade)"/></mask>${clips}</defs>` +
    `<rect width="${W}" height="${H}" rx="18" fill="${t.bg}"/>` +
    `<rect width="${W}" height="${H}" rx="18" fill="url(#dots)" mask="url(#m)"/>` +
    `<rect width="${W}" height="${H}" rx="18" fill="url(#g1)"/><rect width="${W}" height="${H}" rx="18" fill="url(#g2)"/>` +
    `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="18" fill="none" stroke="${t.border}"/>` +
    // left column
    `<circle class="pulse" cx="${x0 + 4}" cy="69" r="4" fill="${t.teal}"/>` +
    mono(x0 + 18, 74, 13, 'SAHANAA0420 · CHENNAI, INDIA', `fill="${t.muted}" letter-spacing="0"`) +
    `<text x="${x0 - 2}" y="138" font-size="48" font-weight="700" letter-spacing="-1.1" class="sans" fill="${t.text}">Sahana Parasumanna Sridhar</text>` +
    `<text x="${x0}" y="178" font-size="22" class="sans" fill="${t.muted}"><tspan fill="${t.text}" font-weight="600">Applied AI Engineer</tspan>  ·  Software Engineer at C1X AdTech</text>` +
    `<rect x="${x0}.5" y="${ty - 30}.5" width="${18 + 9 * cw + 20 * cw + 30}" height="43" rx="10" fill="${t.panel}" fill-opacity="0.7" stroke="${t.border}"/>` +
    mono(x0 + 18, ty, ts, '$ focus', `fill="${t.faint}"`) +
    TAGLINES.map((s, i) => `<g clip-path="url(#c${i})">${mono(tx, ty, ts, s, `fill="${t.teal}" font-weight="600"`)}</g>`).join('') +
    `<g class="caret"><rect class="blink" x="${tx + 2}" y="${ty - 18}" width="${(cw * 0.55).toFixed(1)}" height="23" rx="1" fill="${t.amber}"/></g>` +
    // trace panel
    `<rect x="${px}.5" y="${py}.5" width="${pw}" height="${ph}" rx="12" fill="${t.panel}" fill-opacity="0.82" stroke="${t.border}"/>` +
    mono(px + 18, py + 28, 11, 'TRACE', `fill="${t.faint}" font-weight="700"`) +
    mono(px + 64, py + 28, 11, 'agent.run', `fill="${t.muted}"`) +
    `<text x="${px + pw - 18}" y="${py + 28}" text-anchor="end" font-size="11" class="mono" fill="${t.faint}">6 spans</text>` +
    `<line x1="${px + 1}" y1="${py + 42}" x2="${px + pw}" y2="${py + 42}" stroke="${t.border}"/>` +
    ticks + rows +
    `<line class="head" x1="${bx}" y1="${py + 50}" x2="${bx}" y2="${py + ph - 12}" stroke="${t.amber}" stroke-width="1.5"/>`);
}

mkdirSync(OUT, { recursive: true });
for (const [mode, t] of Object.entries(THEMES)) {
  writeFileSync(join(OUT, `banner-${mode}.svg`), banner(t));
  PROJECTS.forEach((p, i) => writeFileSync(join(OUT, `card-${p.slug}-${mode}.svg`), card(p, t, i)));
}
console.log(`wrote ${2 + 2 * PROJECTS.length} SVGs to assets/`);
