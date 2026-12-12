// WCAG contrast check for a palette, including text at reduced opacity.
// Usage: node contrast.mjs --text "#ecebe4" --bg "#0d0e13,#181b24" --accent "#8d9cff"
// Prints every text-opacity level against every background and flags
// anything under 4.5:1 (AA for body text) so faint text can be raised.

const args = Object.fromEntries(
  process.argv.slice(2).reduce((acc, a, i, all) => {
    if (a.startsWith("--")) acc.push([a.slice(2), all[i + 1]]);
    return acc;
  }, []),
);
if (!args.text || !args.bg) {
  console.error('Usage: node contrast.mjs --text "#hex" --bg "#hex,#hex" [--accent "#hex"]');
  process.exit(1);
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (fg, a, bg) => fg.map((c, i) => c * a + bg[i] * (1 - a));
const lum = (c) => {
  const v = c.map((x) => {
    x /= 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2];
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const text = hex(args.text);
let failures = 0;
for (const bgHex of args.bg.split(",")) {
  const bg = hex(bgHex.trim());
  const row = [];
  for (const pct of [100, 75, 70, 65, 60, 55, 50, 45, 40, 35]) {
    const r = ratio(mix(text, pct / 100, bg), bg);
    const ok = r >= 4.5;
    if (!ok) failures++;
    row.push(`${pct}%:${r.toFixed(2)}${ok ? "" : "✗"}`);
  }
  console.log(`text on ${bgHex.trim()}  ${row.join("  ")}`);
  if (args.accent) {
    const r = ratio(hex(args.accent), bg);
    console.log(`  accent ${args.accent} on ${bgHex.trim()}: ${r.toFixed(2)}${r >= 4.5 ? "" : " ✗ (only use for large text / non-text)"}`);
  }
}
console.log(
  failures
    ? "\n✗ marks fail AA for body text. Don't use those opacities for text smaller than ~24px."
    : "\nAll levels pass AA.",
);
