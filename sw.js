/* Offline support: try the network, fall back to the saved copy. Raise VERSION when files change. */
var VERSION = 'gcse-quest-v4';
var FILES = ['./', './index.html', './css/styles.css', './js/core.js', './js/pack.js', './js/lessons.js', './js/courses.js', './js/course-history.js', './js/course-rs.js', './js/course-science.js', './js/course-english.js', './js/more-maths.js', './js/more-science.js', './js/more-humanities.js', './js/more-english.js', './js/practice.js', './js/exam.js', './js/explore.js', './js/tools.js', './js/app.js', './manifest.webmanifest', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener('activate', function (e) { e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k.indexOf('gcse-quest-') === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== self.location.origin) return;
  e.respondWith(fetch(e.request).then(function (res) {
    if (res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copy); }); }
    return res;
  }).catch(function () { return caches.match(e.request, { ignoreSearch: true }).then(function (r) { return r || caches.match('./index.html'); }); }));
});
