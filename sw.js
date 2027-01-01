/* Offline support for GCSE Quest.
   When you change any file, raise the version number in three places: here, in index.html and in js/core.js. */
var VERSION = 'gcse-quest-v6';
var FILES = [
  './', './index.html', './css/styles.css', './manifest.webmanifest', './js/core.js', './js/planner.js',
  './js/pack.js', './js/lessons.js', './js/courses.js', './js/course-history.js', './js/course-rs.js', './js/course-science.js',
  './js/course-english.js', './js/course-history-germany.js', './js/course-history-asia.js', './js/course-history-health.js', './js/course-history-elizabeth.js', './js/course-rs-christianity.js',
  './js/course-rs-islam.js', './js/course-rs-themes.js', './js/course-maths-number.js', './js/course-maths-algebra.js', './js/course-maths-geometry.js', './js/more-maths.js',
  './js/course-biology.js', './js/course-chemistry.js', './js/course-physics.js', './js/course-language.js', './js/course-literature.js', './js/course-set-texts.js',
  './js/more-science.js', './js/more-humanities.js', './js/more-english.js', './js/practice.js', './js/practice-more.js', './js/exam.js',
  './js/papers.js', './js/exam-history.js', './js/exam-history-topics.js', './js/exam-rs.js', './js/exam-rs-themes.js', './js/exam-language.js',
  './js/exam-literature.js', './js/exam-maths.js', './js/exam-science.js', './js/exam-year9.js', './js/explore.js', './js/diagrams.js',
  './js/course-map.js', './js/tools.js', './js/extras.js', './js/app.js', './icons/apple-touch-icon.png', './icons/icon-192.png',
  './icons/icon-512-maskable.png', './icons/icon-512.png'
];
var WAIT = 3000;

/* Saves one file at a time and skips the browser's own cache, so one missing file never stops the rest. */
function save(cache, file) {
  return fetch(file, { cache: 'reload' }).then(function (res) {
    if (!res.ok) throw new Error(res.status);
    return cache.put(file, res);
  });
}
function fill() {
  return caches.open(VERSION).then(function (cache) {
    return Promise.allSettled(FILES.map(function (file) {
      return cache.match(file).then(function (have) { return have || save(cache, file).catch(function () { return save(cache, file); }); });
    })).then(function (all) {
      all.forEach(function (x, i) { if (x.status === 'rejected') console.warn('GCSE Quest could not save ' + FILES[i] + ' for offline use.', x.reason); });
    });
  });
}
self.addEventListener('install', function (e) { e.waitUntil(fill()); });
self.addEventListener('activate', function (e) {
  /* Only this app's older copies are removed. Other apps on the same site are left alone. */
  e.waitUntil(fill().then(function () { return caches.keys(); }).then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('gcse-quest-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* A page on the same version is taken over quietly. A page on another version is asked first. */
self.addEventListener('message', function (e) {
  var m = e.data || {};
  if (m.type === 'take-over') self.skipWaiting();
  if (m.type === 'hello') { if (m.version === VERSION) self.skipWaiting(); else if (e.source) e.source.postMessage({ type: 'other-version', version: VERSION }); }
});

function versionIn(html) { var m = html.match(/name="app-version" content="([^"]+)"/); return m ? m[1] : ''; }
/* Asks the website which version is live, at most once a minute. Files from two versions are never mixed. */
var asked = 0, live = null;
function stillCurrent() {
  if (Date.now() - asked > 60000 || !live) {
    asked = Date.now();
    live = fetch('./index.html', { cache: 'no-store' }).then(function (res) { return res.ok ? res.text() : ''; }).then(function (t) { return versionIn(t) === VERSION; }).catch(function () { return false; });
  }
  return live;
}
function offline() { return new Response('Offline', { status: 503, statusText: 'Offline' }); }
function savedPage(cache, request) { return cache.match(request, { ignoreSearch: true }).then(function (r) { return r || cache.match('./index.html'); }); }

function page(request) {
  return caches.open(VERSION).then(function (cache) {
    var network = fetch(request).then(function (res) {
      if (!res.ok) throw new Error(res.status);
      if (/\/test\.html$/.test(new URL(request.url).pathname)) return res;
      return res.clone().text().then(function (t) {
        var v = versionIn(t);
        if (v && v !== VERSION) return savedPage(cache, request).then(function (r) { return r || res; });
        if (v) cache.put('./index.html', res.clone());
        return res;
      });
    });
    var slow = new Promise(function (ok) { setTimeout(ok, WAIT); }).then(function () { return savedPage(cache, request); });
    return Promise.race([network, slow.then(function (r) { return r || network; })]).catch(function () { return savedPage(cache, request).then(function (r) { return r || offline(); }); });
  });
}
function asset(event) {
  var request = event.request;
  return caches.open(VERSION).then(function (cache) {
    return cache.match(request, { ignoreSearch: true }).then(function (have) {
      if (have) {
        event.waitUntil(stillCurrent().then(function (ok) { if (ok) return fetch(request, { cache: 'no-cache' }).then(function (res) { if (res.ok) return cache.put(request, res); }); }).catch(function () {}));
        return have;
      }
      return fetch(request).then(function (res) {
        if (!res.ok) return res;
        var copy = res.clone();
        event.waitUntil(stillCurrent().then(function (ok) { if (ok) return cache.put(request, copy); }).catch(function () {}));
        return res;
      }).catch(offline);
    });
  });
}
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  /* Checks made by the app itself, such as asking for a fresh copy, go straight to the network. */
  if (e.request.cache === 'reload' || e.request.cache === 'no-store') return;
  e.respondWith(e.request.mode === 'navigate' ? page(e.request) : asset(e));
});
