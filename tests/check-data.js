// Data checks: run with `node tests/check-data.js`. Fails (exit 1) on any problem.
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = path.resolve(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
const problems = [];
const fail = (m) => problems.push(m);

// Load the data scripts the same way the browser does (in index.html order).
const html = read("index.html");
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
const ctx = { window: {} }; ctx.window = ctx; vm.createContext(ctx);
for (const s of scripts.filter((s) => /^js\/(data-|hints-)/.test(s))) vm.runInContext(read(s), ctx, { filename: s });
const { COUNTRIES, HINTS, CAPITALS } = ctx;

// Countries
if (COUNTRIES.length !== 197) fail(`expected 197 countries, found ${COUNTRIES.length}`);
const codes = new Set();
for (const c of COUNTRIES) {
  if (codes.has(c.code)) fail(`duplicate code ${c.code}`);
  codes.add(c.code);
  for (const k of ["name", "region", "capital", "currency"]) if (!c[k]) fail(`${c.code}: missing ${k}`);
  if (!Array.isArray(c.langs) || !c.langs.length) fail(`${c.code}: no languages`);
  if (!Array.isArray(c.facts) || c.facts.length < 3) fail(`${c.code}: needs 3 facts`);
  const [lat, lng] = c.ll || [];
  if (!(Math.abs(lat) <= 90 && Math.abs(lng) <= 180)) fail(`${c.code}: bad coordinates`);
  if (!fs.existsSync(path.join(ROOT, "flags", c.code.toLowerCase() + ".svg"))) fail(`${c.code}: flag file missing`);
  if (!CAPITALS[c.code]) fail(`${c.code}: no capital location / memory hook`);
}

// Mystery hints: three per country, none naming the country, its capital or its people.
const N = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const rx = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
for (const c of COUNTRIES) {
  const h = HINTS[c.code];
  if (!h) { fail(`${c.code}: no mystery hints`); continue; }
  if (h.hints.length !== 3) fail(`${c.code}: needs exactly 3 hints, has ${h.hints.length}`);
  const giveaways = [c.name, ...c.alt, c.capital, ...c.capAlt, ...h.demonyms].filter((x) => x && x.length > 2);
  h.hints.forEach((t, i) => {
    if (t.length < 20) fail(`${c.code} hint ${i + 1}: too short`);
    for (const g of giveaways) if (new RegExp("(^|[^a-z])" + rx(N(g)) + "($|[^a-z])").test(N(t))) fail(`${c.code} hint ${i + 1} gives away "${g}": ${t}`);
  });
}
for (const k of Object.keys(HINTS)) if (!codes.has(k)) fail(`hints for unknown code ${k}`);

// Every file the page loads exists, and every script is in the offline cache.
const sw = read("sw.js");
for (const s of scripts) {
  if (!fs.existsSync(path.join(ROOT, s))) fail(`index.html loads missing file ${s}`);
  if (!sw.includes(`"${s}"`)) fail(`sw.js doesn't cache ${s}, so it won't work offline`);
}
for (const m of sw.matchAll(/"((?:js|vendor|fonts|icons)\/[^"]+)"/g)) if (!fs.existsSync(path.join(ROOT, m[1]))) fail(`sw.js caches missing file ${m[1]}`);
if (!sw.includes('"__VERSION__"')) fail("sw.js must keep the __VERSION__ placeholder for the deploy step");

if (problems.length) { console.error(`✗ ${problems.length} problem(s):\n` + problems.map((p) => "  - " + p).join("\n")); process.exit(1); }
console.log(`✓ data ok: ${COUNTRIES.length} countries, ${Object.keys(HINTS).length * 3} hints, ${scripts.length} scripts`);
