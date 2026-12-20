/* عامل خدمة للعمل بلا إنترنت:
   - الصفحة: الإنترنت أولًا (فيصلك كل تحديث)، ثم النسخة المحفوظة عند الانقطاع.
   - المكتبات والخطوط: النسخة المحفوظة أولًا (سريع ويعمل بلا إنترنت).
   - طلبات Supabase لا تُعترض أبدًا (البيانات تُحفظ داخل التطبيق نفسه). */
var V = "transfers-v2";
var SHELL = ["./", "./index.html", "./manifest.json"];
var LIBS = ["https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.109.0"];
var CDN = /^https:\/\/(cdn\.jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com)\//;

self.addEventListener("install", function (e) {
  e.waitUntil((async function () {
    var c = await caches.open(V);
    await Promise.all(SHELL.map(function (u) { return c.add(u).catch(function () {}); }));
    await Promise.all(LIBS.map(function (u) {
      return fetch(new Request(u, { mode: "no-cors" })).then(function (r) { return c.put(u, r); }).catch(function () {});
    }));
    self.skipWaiting();
  })());
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== V; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var r = e.request;
  if (r.method !== "GET") return;
  if (CDN.test(r.url)) {
    e.respondWith(caches.match(r).then(function (hit) {
      return hit || fetch(r).then(function (res) {
        var copy = res.clone();
        caches.open(V).then(function (c) { c.put(r, copy); });
        return res;
      });
    }));
    return;
  }
  if (new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(r).then(function (res) {
      var copy = res.clone();
      caches.open(V).then(function (c) { c.put(r, copy); });
      return res;
    }).catch(function () {
      return caches.match(r, { ignoreSearch: true }).then(function (hit) {
        return hit || (r.mode === "navigate" ? caches.match("./index.html") : undefined);
      });
    })
  );
});


