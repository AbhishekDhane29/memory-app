// Renders pages in Chrome and checks accessibility, targets, overflow and focus.
// Needs: npm i puppeteer-core axe-core (dev only) and Chrome. Set CHROME to its path if it isn't found.
// node check.mjs page.html|http://localhost:5173/#/today [more] [--shots dir]
import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url'; import fs from 'node:fs'; import path from 'node:path';
const req = createRequire(process.cwd() + '/'); const pp = req('puppeteer-core'); const axe = fs.readFileSync(req.resolve('axe-core/axe.min.js'), 'utf8');
const args = process.argv.slice(2); const si = args.indexOf('--shots'); const shots = si >= 0 ? args.splice(si, 2)[1] : null;
const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const b = await pp.launch({ executablePath: chrome, headless: true }); let fail = 0, n = 0;
const ok = (name, bad) => { n++; if (bad.length) { fail++; console.log('FAIL', name, JSON.stringify(bad).slice(0, 700)); } };
await Promise.all(args.map(async (file) => {
  const p = await b.newPage(); const live = /^https?:/.test(file); const url = live ? file : pathToFileURL(path.resolve(file)).href;
  const f = live ? file.replace(/^https?:\/\/[^/]+\/?/, '').replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home' : path.basename(file, '.html');
  for (const w of [1280, 768, 390, 320]) {
    await p.setViewport({ width: w, height: 900 }); await p.goto('about:blank'); await p.goto(url, { waitUntil: 'load' }); await p.waitForSelector('h1'); await p.evaluate(() => document.fonts.ready); await p.evaluate(() => document.getAnimations().forEach((a) => a.finish())); await new Promise((r) => setTimeout(r, 250));
    await p.evaluate(axe);
    ok(`${f} ${w} axe`, await p.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }).then((r) => r.violations.map((v) => [v.id, v.nodes.length, v.nodes[0].html.slice(0, 120), v.nodes[0].failureSummary.slice(0, 200)]))));
    ok(`${f} ${w} sideways scroll`, await p.evaluate(() => document.documentElement.scrollWidth > innerWidth ? [document.documentElement.scrollWidth] : []));
    ok(`${f} ${w} text cut off`, await p.evaluate(() => [...document.querySelectorAll('button,a,h1,h2,h3,p,dd,label,span')].filter((e) => e.checkVisibility() && !e.closest('.ds-board,.ds-sr') && !e.matches('.ds-sr') && (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' || e.getBoundingClientRect().right > innerWidth + 1)).map((e) => e.className + ':' + e.textContent.trim().slice(0, 40))));
    ok(`${f} ${w} targets 44px`, await p.evaluate(() => [...document.querySelectorAll('button,a,input,textarea')].filter((e) => e.checkVisibility()).map((e) => { const x = e.closest('.ds-hit,.ds-chip') || e, r = x.getBoundingClientRect(), t = parseFloat(getComputedStyle(x, '::before').top), g = t < 0 ? -2 * t : 0; const tile = x.matches('.ds-tile'); return [x.className, x.textContent.trim().slice(0, 24), Math.round(r.width), Math.round(r.height + g), tile ? 24 : 44]; }).filter((x) => x[2] < x[4] || x[3] < 44)));
    ok(`${f} ${w} closed groups are hidden`, await p.evaluate(() => [...document.querySelectorAll('[aria-expanded="false"][aria-controls]')].filter((b) => b.checkVisibility() && document.getElementById(b.getAttribute('aria-controls'))?.checkVisibility()).map((b) => b.textContent.trim())));
    ok(`${f} ${w} dialog starts on a field`, await p.evaluate(() => { const d = document.querySelector('dialog[open]'); return d && d.querySelector('input,textarea') && document.activeElement.matches('button') ? ['focus is on ' + document.activeElement.getAttribute('aria-label')] : []; }));
    if (shots) await p.screenshot({ path: `${shots}/${f}-${w}.png`, fullPage: true });
  }
  await p.setViewport({ width: 1280, height: 900 }); await p.reload(); await p.waitForSelector('h1');
  const total = await p.evaluate(() => { const d = document.querySelector('dialog[open]') || document; const r = new Set(); return [...d.querySelectorAll('button,a[href],input,textarea,[tabindex="0"]')].filter((e) => { if (!e.checkVisibility() || e.disabled) return false; if (e.type === 'radio') { if (r.has(e.name)) return false; r.add(e.name); } return true; }).length; });
  const bad = [], seen = new Set();
  for (let i = 0; i <= total; i++) { if (i) await p.keyboard.press('Tab'); if (await p.evaluate(() => document.activeElement === document.body)) continue; /* page start, or browser UI after a dialog's last control */ const x = await p.evaluate((i) => { const a = document.activeElement; a.dataset.k ??= i; const e = a.closest('.ds-chip') || a, s = getComputedStyle(e); return [a.dataset.k, e.className || e.tagName, s.outlineStyle + s.outlineWidth]; }, i); seen.add(x[0]); if (i && x[2] !== 'solid2px') bad.push(x); }
  ok(`${f} focus ring`, bad); ok(`${f} keyboard reaches all ${total}`, seen.size === total ? [] : [seen.size]);
  await p.setViewport({ width: 640, height: 900 }); await p.reload(); await p.waitForSelector('h1'); await p.addStyleTag({ content: 'html{font-size:200%}' });
  ok(`${f} 200% text`, await p.evaluate(() => document.documentElement.scrollWidth > innerWidth ? [document.documentElement.scrollWidth] : []));
}));
console.log(`${n - fail}/${n} passed`); await b.close(); process.exit(fail ? 1 : 0);
