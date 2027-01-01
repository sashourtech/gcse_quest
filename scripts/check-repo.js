/* Checks that the files in this folder agree with each other. No installs needed: node scripts/check-repo.js */
'use strict';
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = function (f) { return fs.readFileSync(path.join(root, f), 'utf8'); };
const exists = function (f) { return fs.existsSync(path.join(root, f)); };
let total = 0, failed = 0;

function check(name, problems) {
  total++;
  if (!problems.length) { console.log('PASS  ' + name); return; }
  failed++;
  console.log('FAIL  ' + name);
  problems.slice(0, 12).forEach(function (p) { console.log('      ' + p); });
}
function all(text, pattern) { return Array.from(text.matchAll(pattern), function (m) { return m[1]; }); }
function missingFrom(a, b, where) { return a.filter(function (x) { return b.indexOf(x) === -1; }).map(function (x) { return x + ' is missing from ' + where; }); }

const page = read('index.html'), worker = read('sw.js'), tests = read('test.html'), core = read('js/core.js'), css = read('css/styles.css');
const scripts = all(page, /<script src="(js\/[^"]+)"/g);
const saved = all((worker.match(/var FILES = \[[\s\S]*?\];/) || [''])[0], /'\.\/([^']*)'/g);
const tested = all(tests, /<script src="(js\/[^"]+)"/g);
const onDisk = fs.readdirSync(path.join(root, 'js')).filter(function (f) { return /\.js$/.test(f); }).map(function (f) { return 'js/' + f; });
const icons = fs.readdirSync(path.join(root, 'icons')).map(function (f) { return 'icons/' + f; });

/* ---------- the same files everywhere ---------- */
check('index.html loads every file in js, and only those', missingFrom(onDisk, scripts, 'index.html').concat(missingFrom(scripts, onDisk, 'the js folder')));
check('sw.js saves every script for offline use', missingFrom(scripts, saved, 'FILES in sw.js').concat(missingFrom(saved.filter(function (f) { return /^js\//.test(f); }), scripts, 'index.html')));
check('test.html loads every script except app.js, in the same order', scripts.filter(function (f) { return f !== 'js/app.js'; }).join() === tested.join() ? [] : missingFrom(scripts.filter(function (f) { return f !== 'js/app.js'; }), tested, 'test.html').concat('The two lists must match, in the same order.'));
check('sw.js also saves the page, styles, manifest and icons', missingFrom(['', 'index.html', 'css/styles.css', 'manifest.webmanifest'].concat(icons), saved, 'FILES in sw.js'));
check('Every file named in sw.js exists', saved.filter(function (f) { return f && !exists(f); }).map(function (f) { return f + ' does not exist'; }));
check('Scripts in index.html are deferred', scripts.filter(function (f) { return page.indexOf('<script src="' + f + '" defer>') === -1; }).map(function (f) { return f + ' has no defer'; }));

/* ---------- versions ---------- */
const versions = { 'index.html': (page.match(/name="app-version" content="([^"]+)"/) || [])[1], 'sw.js': (worker.match(/VERSION = '([^']+)'/) || [])[1], 'js/core.js': (core.match(/VERSION: '([^']+)'/) || [])[1] };
const names = Object.keys(versions), first = versions['sw.js'];
check('The version is the same in index.html, sw.js and js/core.js (' + first + ')', names.filter(function (n) { return versions[n] !== first || !/^gcse-quest-/.test(versions[n] || ''); }).map(function (n) { return n + ' says ' + versions[n]; }));

/* ---------- manifest and icons ---------- */
function png(file) {
  const b = fs.readFileSync(path.join(root, file));
  if (b.toString('latin1', 1, 4) !== 'PNG') return null;
  return { size: b.readUInt32BE(16) + 'x' + b.readUInt32BE(20), alpha: b[25] === 4 || b[25] === 6 || b.includes('tRNS') };
}
let manifest = null;
try { manifest = JSON.parse(read('manifest.webmanifest')); } catch (e) { /* reported below */ }
check('manifest.webmanifest is valid and complete', manifest ? ['id', 'name', 'short_name', 'description', 'start_url', 'scope', 'icons'].filter(function (k) { return !manifest[k]; }).map(function (k) { return k + ' is missing'; }).concat(manifest.start_url === './index.html' ? [] : 'start_url must stay ./index.html', manifest.scope === './' ? [] : 'scope must stay ./') : ['It is not valid JSON.']);
check('Every manifest icon exists, is the size it says and has a valid purpose', (manifest && manifest.icons || []).reduce(function (bad, i) {
  if (!exists(i.src)) return bad.concat(i.src + ' does not exist');
  const p = png(i.src);
  if (!p || p.size !== i.sizes) bad.push(i.src + ' is ' + (p ? p.size : 'not a PNG') + ', not ' + i.sizes);
  if (['any', 'maskable', 'monochrome'].indexOf(i.purpose) === -1) bad.push(i.src + ' has no valid purpose');
  if (i.purpose === 'maskable' && p && p.alpha) bad.push(i.src + ' must have a solid background');
  return bad;
}, manifest && manifest.icons && manifest.icons.some(function (i) { return i.purpose === 'any'; }) ? [] : ['There must be an icon with purpose "any".']));
const touch = exists('icons/apple-touch-icon.png') ? png('icons/apple-touch-icon.png') : null;
check('The iPad icon is a solid 180x180 PNG', !touch ? ['icons/apple-touch-icon.png is missing or is not a PNG'] : (touch.size === '180x180' ? [] : ['It is ' + touch.size]).concat(touch.alpha ? ['It must have a solid background.'] : []));

/* ---------- links, privacy and safety ---------- */
const SVG = 'http://www.w3.org/2000/svg';
check('Every web link in the js files uses https', onDisk.reduce(function (bad, f) { return bad.concat(all(read(f), /((?:http|javascript|data|ftp):[^\s'"|)]{3,80})/gi).filter(function (u) { return u !== SVG && !/^data:\s/.test(u) && /^(https?|ftp):\/\/|^javascript:/i.test(u) && !/^https:/i.test(u); }).map(function (u) { return f + ': ' + u; })); }, []));
check('js/explore.js has links, all https', (function () { const u = all(read('js/explore.js'), /['"]([a-z]+:\/\/[^'"]+)['"]/gi); return u.length < 10 ? ['Only ' + u.length + ' links found.'] : u.filter(function (x) { return !/^https:\/\//.test(x); }); })());
check('The page loads nothing from other websites', all(page, /<(?:script|link|img|iframe)[^>]+(?:src|href)="((?:https?:)?\/\/[^"]+)"/gi).concat(all(css, /(@import[^;]+|url\(\s*['"]?(?:https?:)?\/\/[^)]+\))/gi)));
check('Typed text is never run as page code', onDisk.reduce(function (bad, f) { return bad.concat(all(read(f), /(\.innerHTML|\.outerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|new Function\s*\()/g).map(function (x) { return f + ' uses ' + x; })); }, []));

/* ---------- colours: WCAG AA needs 4.5 to 1 ---------- */
function light(hex) { const c = [1, 3, 5].map(function (i) { const v = parseInt(hex.slice(i, i + 2), 16) / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }
function contrast(a, b) { const x = light(a), y = light(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
function vars(selector) { const out = {}; css.split('\n').forEach(function (line) { if (line.indexOf(selector + '{') === 0) Array.from(line.matchAll(/--([a-z-]+):(#[0-9A-Fa-f]{6})/g), function (m) { out[m[1]] = m[2]; }); }); return out; }
const looks = {};
['paper', 'ink'].forEach(function (t) {
  const ink = t === 'ink' ? vars(':root[data-theme="ink"]') : {};
  ['blue', 'sage', 'plum'].forEach(function (a) { looks[t + ' ' + a] = Object.assign({}, vars(':root'), ink, a === 'blue' ? {} : vars((t === 'ink' ? ':root[data-theme="ink"]' : ':root') + '[data-accent="' + a + '"]')); });
});
check('Every colour theme meets WCAG AA contrast', Object.keys(looks).reduce(function (bad, n) {
  const c = looks[n];
  return bad.concat([['ink', 'bg'], ['ink', 'panel'], ['muted', 'bg'], ['muted', 'panel'], ['accent', 'bg'], ['accent', 'panel'], ['on-accent', 'accent'], ['crimson', 'panel'], ['gold', 'gold-bg'], ['red', 'panel'], ['amber', 'panel'], ['green', 'panel'], ['on-rag', 'red'], ['on-rag', 'amber'], ['on-rag', 'green']]
    .filter(function (p) { return !c[p[0]] || !c[p[1]] || contrast(c[p[0]], c[p[1]]) < 4.5; }).map(function (p) { return n + ': ' + p.join(' on ') + ' is ' + (c[p[0]] && c[p[1]] ? contrast(c[p[0]], c[p[1]]).toFixed(2) : 'not set'); }));
}, []));

console.log(failed ? '\n' + failed + ' of ' + total + ' checks FAILED' : '\nAll ' + total + ' checks passed');
process.exit(failed ? 1 : 0);
