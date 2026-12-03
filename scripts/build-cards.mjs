#!/usr/bin/env node
// Generates the README's SVGs: the header and the four project cards, each in
// GitHub's light and dark neutral palettes. No dependencies.
//   node scripts/build-cards.mjs
// Sizes are 1:1 with GitHub's ~830px README column: the header is 830 wide and
// each card is 415 (half), with the grid gutters drawn into the cards.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');

// GitHub's image proxy blocks web fonts, so system stacks only.
const SERIF = `ui-serif, 'New York', 'Iowan Old Style', Charter, Georgia, serif`;
const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Noto Sans', Helvetica, Arial, sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, 'SF Mono', Menlo, Consolas, monospace`;

// GitHub Primer neutrals. Rules use border at 70% like GitHub's h2 underline.
const THEMES = {
  light: { fg: '#1f2328', muted: '#59636e', border: '#d1d9e0', canvas: '#ffffff' },
  dark: { fg: '#f0f6fc', muted: '#9198a1', border: '#3d444d', canvas: '#0d1117' },
};

// Order = grid order: left-to-right, top-to-bottom.
const PROJECTS = [
  {
    slug: 'evolvekit', name: 'EvolveKit',
    desc: 'Turns agent trajectories into evidence-linked skills.',
    label: 'Held-out Claude Haiku preference tasks',
    result: '0/18 → 17/18',
    tags: ['TypeScript', 'Fisher exact', 'Mantel–Haenszel'],
  },
  {
    slug: 'groundtruth', name: 'GroundTruth',
    desc: 'Evidence-grounded research agents for Claude Code.',
    label: 'Unsupported-premise detection (preliminary)',
    result: '1/4 → 4/4 runs',
    tags: ['Claude Code plugin', 'Claim-level provenance'],
  },
  {
    slug: 'measured-design', name: 'Measured Design',
    desc: 'Verification-driven design engineering for agents.',
    label: 'Playwright checks behind human approval gates',
    result: '6 verification tools',
    tags: ['Claude Code', 'Codex', 'Cursor'],
  },
  {
    slug: 'obsurve', name: 'Obsurve',
    desc: 'Deploy regression detection for OpenTelemetry.',
    label: 'Attributes each slowdown to its critical-path span',
    result: 'deploy → endpoint → span',
    tags: ['TypeScript', 'Mann–Whitney', 'Incident fingerprints'],
  },
];

const SEP = '\u2002·\u2002'; // en spaces: survive SVG whitespace collapsing
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const svg = (w, h, title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">` +
  `<style>.serif{font-family:${SERIF}}.sans{font-family:${SANS}}.mono{font-family:${MONO}}</style>${body}</svg>\n`;
const text = (x, y, cls, size, fill, str, extra = '') =>
  `<text x="${x}" y="${y}" class="${cls}" font-size="${size}" fill="${fill}" ${extra}>${esc(str)}</text>`;

function header(t) {
  const W = 830, H = 164;
  return svg(W, H, 'Sahana Parasumanna Sridhar. Applied AI Engineer: agent systems, LLM evaluation and research engineering. Software Engineer at C1X AdTech, Chennai, India.',
    text(0, 50, 'serif', 46, t.fg, 'Sahana Parasumanna Sridhar', 'letter-spacing="-0.4"') +
    `<text x="1" y="88" class="sans" font-size="17" fill="${t.fg}"><tspan font-weight="600">Applied AI Engineer</tspan><tspan fill="${t.muted}">${SEP}</tspan>Agent systems, LLM evaluation &amp; research engineering</text>` +
    `<rect x="0" y="110" width="${W}" height="1" fill="${t.border}" fill-opacity="0.7"/>` +
    text(1, 138, 'sans', 14, t.muted, `Software Engineer at C1X AdTech${SEP}Chennai, India`));
}

// Cards sit in a 2x2 grid of <img width="50%">. Each SVG carries its share of
// the gutters so outer edges align with the text column and inner gaps match.
const CW = 415, CH = 192, GX = 8, GY = 5; // GY + the inline line-box gap ≈ GX
function card(p, t, i) {
  const col = i % 2, row = Math.floor(i / 2);
  const x = col ? GX : 0, y = row ? GY : 0;
  const w = CW - GX, h = CH - GY, pad = 20, L = x + pad;
  return svg(CW, CH, `${p.name}. ${p.desc} ${p.label}: ${p.result}.`,
    `<rect x="${x + 0.5}" y="${y + 0.5}" width="${w - 1}" height="${h - 1}" rx="6" fill="${t.canvas}" stroke="${t.border}"/>` +
    text(L, y + 38, 'sans', 16, t.fg, p.name, 'font-weight="600"') +
    text(L, y + 61, 'sans', 13.5, t.muted, p.desc) +
    text(L, y + 98, 'sans', 12, t.muted, p.label) +
    text(L, y + 125, 'mono', 20, t.fg, p.result, 'letter-spacing="-0.2"') +
    `<rect x="${L}" y="${y + h - 44}" width="${w - 2 * pad}" height="1" fill="${t.border}" fill-opacity="0.7"/>` +
    text(L, y + h - 19, 'sans', 12, t.muted, p.tags.join(SEP)));
}

mkdirSync(OUT, { recursive: true });
for (const f of readdirSync(OUT)) if (f.endsWith('.svg')) rmSync(join(OUT, f)); // drop renamed/retired assets
for (const [mode, t] of Object.entries(THEMES)) {
  writeFileSync(join(OUT, `header-${mode}.svg`), header(t));
  PROJECTS.forEach((p, i) => writeFileSync(join(OUT, `card-${p.slug}-${mode}.svg`), card(p, t, i)));
}
console.log(`wrote ${2 + 2 * PROJECTS.length} SVGs to assets/`);
