// Study Hub Service Worker (network-first for app files, cache-first for vendor/icons)
// Only registered on https:// or localhost — never affects file:// single-file HTML bundles.
// PRECACHE:START
const CACHE_NAME = "study-hub-f2b5ed84";
const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js",
  "./core/css/style.css",
  "./core/js/registry.js",
  "./core/js/store.js",
  "./core/js/grader.js",
  "./core/js/math-utils.js",
  "./core/js/media-renderer.js",
  "./core/js/drawer.js",
  "./core/js/exam-engine.js",
  "./core/js/supabase-config.js",
  "./core/js/cloud-sync.js",
  "./shared/signal-kit/svg-renderer.js",
  "./core/js/views/hub-view.js",
  "./core/js/views/quiz-view.js",
  "./core/js/views/flashcard-view.js",
  "./core/js/views/theory-view.js",
  "./core/js/views/modals-view.js",
  "./core/js/app.js",
  "./subjects/it4593/config.js",
  "./subjects/it4593/renderer.js",
  "./subjects/it4593/calculators.js",
  "./subjects/it4593/data/formulas.js",
  "./subjects/it4593/data/chapters/ch01.js",
  "./subjects/it4593/data/chapters/ch02.js",
  "./subjects/it4593/data/chapters/ch03.js",
  "./subjects/it4593/data/chapters/ch04.js",
  "./subjects/it4593/data/chapters/ch05.js",
  "./subjects/it4593/data/chapters/ch06.js",
  "./subjects/it4593/data/chapters/ch07.js",
  "./subjects/it4593/data/chapters/ch08.js",
  "./subjects/it4593/data/chapters/ch09.js",
  "./subjects/it4593/data/chapters/ch10.js",
  "./subjects/it4593/data/chapters/ch11.js",
  "./subjects/it4593/data/old-exams.js",
  "./subjects/it4593/data/generators.js",
  "./subjects/it4593/data/flashcards.js",
  "./subjects/it4593/data/theory-notes.js",
  "./subjects/it4593/data/theory/th01.js",
  "./subjects/it4593/data/theory/th02.js",
  "./subjects/it4593/data/theory/th03.js",
  "./subjects/it4593/data/theory/th04.js",
  "./subjects/it4593/data/theory/th05.js",
  "./subjects/it4593/data/theory/th06.js",
  "./subjects/it4593/data/theory/th07.js",
  "./subjects/it4593/data/theory/th08.js",
  "./subjects/it4593/data/theory/th09.js",
  "./subjects/it4593/data/theory/th10.js",
  "./subjects/it4593/data/theory/th11.js",
  "./subjects/it4593/data/lecture-notes.js",
  "./subjects/it4593/data/lecture/ln01.js",
  "./subjects/it4593/data/lecture/ln02.js",
  "./subjects/it4593/data/lecture/ln03.js",
  "./subjects/it4593/data/lecture/ln04.js",
  "./subjects/it4593/data/lecture/ln05.js",
  "./subjects/it4593/data/lecture/ln06.js",
  "./subjects/it4593/data/lecture/ln07.js",
  "./subjects/it4593/data/lecture/ln08.js",
  "./subjects/it4593/data/lecture/ln09.js",
  "./subjects/it4593/data/lecture/ln10.js",
  "./subjects/it4593/data/lecture/ln11.js",
  "./subjects/it4593/data/lecture/ln12.js",
  "./subjects/it4593/data/theory-quiz.js",
  "./subjects/it4593/data/register.js",
  "./subjects/it4785/config.js",
  "./subjects/it4785/renderer.js",
  "./subjects/it4785/calculators.js",
  "./subjects/it4785/data/formulas.js",
  "./subjects/it4785/data/chapters/ch01.js",
  "./subjects/it4785/data/chapters/ch02.js",
  "./subjects/it4785/data/chapters/ch03.js",
  "./subjects/it4785/data/chapters/ch04.js",
  "./subjects/it4785/data/chapters/ch05.js",
  "./subjects/it4785/data/chapters/ch06.js",
  "./subjects/it4785/data/chapters/ch07.js",
  "./subjects/it4785/data/chapters/ch08.js",
  "./subjects/it4785/data/chapters/ch09.js",
  "./subjects/it4785/data/chapters/ch10.js",
  "./subjects/it4785/data/old-exams.js",
  "./subjects/it4785/data/generators.js",
  "./subjects/it4785/data/flashcards.js",
  "./subjects/it4785/data/theory-notes.js",
  "./subjects/it4785/data/lecture-notes.js",
  "./subjects/it4785/data/lecture/ln01.js",
  "./subjects/it4785/data/lecture/ln02.js",
  "./subjects/it4785/data/lecture/ln03.js",
  "./subjects/it4785/data/lecture/ln04.js",
  "./subjects/it4785/data/lecture/ln05.js",
  "./subjects/it4785/data/lecture/ln06.js",
  "./subjects/it4785/data/lecture/ln07.js",
  "./subjects/it4785/data/lecture/ln08.js",
  "./subjects/it4785/data/lecture/ln09.js",
  "./subjects/it4785/data/lecture/ln10.js",
  "./subjects/it4785/data/lecture/ln11.js",
  "./subjects/it4785/data/theory-quiz.js",
  "./subjects/it4785/data/register.js",
  "./subjects/it3180/config.js",
  "./subjects/it3180/renderer.js",
  "./subjects/it3180/calculators.js",
  "./subjects/it3180/data/formulas.js",
  "./subjects/it3180/data/chapters/ch01.js",
  "./subjects/it3180/data/chapters/ch02.js",
  "./subjects/it3180/data/chapters/ch03.js",
  "./subjects/it3180/data/chapters/ch04.js",
  "./subjects/it3180/data/chapters/ch05.js",
  "./subjects/it3180/data/chapters/ch06.js",
  "./subjects/it3180/data/chapters/ch07.js",
  "./subjects/it3180/data/chapters/ch08.js",
  "./subjects/it3180/data/chapters/ch09.js",
  "./subjects/it3180/data/old-exams.js",
  "./subjects/it3180/data/generators.js",
  "./subjects/it3180/data/flashcards.js",
  "./subjects/it3180/data/theory-notes.js",
  "./subjects/it3180/data/lecture-notes.js",
  "./subjects/it3180/data/theory-quiz.js",
  "./subjects/it3180/data/register.js",
  "./subjects/it3120/config.js",
  "./subjects/it3120/renderer.js",
  "./subjects/it3120/calculators.js",
  "./subjects/it3120/data/formulas.js",
  "./subjects/it3120/data/chapters/ch01.js",
  "./subjects/it3120/data/chapters/ch02.js",
  "./subjects/it3120/data/chapters/ch03.js",
  "./subjects/it3120/data/chapters/ch04.js",
  "./subjects/it3120/data/chapters/ch05.js",
  "./subjects/it3120/data/chapters/ch06.js",
  "./subjects/it3120/data/chapters/ch07.js",
  "./subjects/it3120/data/chapters/ch08.js",
  "./subjects/it3120/data/chapters/ch09.js",
  "./subjects/it3120/data/chapters/ch10.js",
  "./subjects/it3120/data/chapters/ch11.js",
  "./subjects/it3120/data/old-exams.js",
  "./subjects/it3120/data/generators.js",
  "./subjects/it3120/data/flashcards.js",
  "./subjects/it3120/data/theory-notes.js",
  "./subjects/it3120/data/lecture-notes.js",
  "./subjects/it3120/data/lecture/ln01.js",
  "./subjects/it3120/data/lecture/ln02.js",
  "./subjects/it3120/data/lecture/ln03.js",
  "./subjects/it3120/data/lecture/ln04.js",
  "./subjects/it3120/data/lecture/ln05.js",
  "./subjects/it3120/data/lecture/ln06.js",
  "./subjects/it3120/data/lecture/ln07.js",
  "./subjects/it3120/data/lecture/ln08.js",
  "./subjects/it3120/data/lecture/ln09.js",
  "./subjects/it3120/data/lecture/ln10.js",
  "./subjects/it3120/data/lecture/ln11.js",
  "./subjects/it3120/data/theory-quiz.js",
  "./subjects/it3120/data/register.js",
  "./subjects/it4172/config.js",
  "./subjects/it4172/renderer.js",
  "./subjects/it4172/calculators.js",
  "./subjects/it4172/data/formulas.js",
  "./subjects/it4172/data/chapters/ch01.js",
  "./subjects/it4172/data/chapters/ch02.js",
  "./subjects/it4172/data/chapters/ch03.js",
  "./subjects/it4172/data/chapters/ch04.js",
  "./subjects/it4172/data/chapters/ch05.js",
  "./subjects/it4172/data/old-exams.js",
  "./subjects/it4172/data/generators.js",
  "./subjects/it4172/data/flashcards.js",
  "./subjects/it4172/data/theory-notes.js",
  "./subjects/it4172/data/lecture-notes.js",
  "./subjects/it4172/data/lecture/ln01.js",
  "./subjects/it4172/data/lecture/ln02.js",
  "./subjects/it4172/data/lecture/ln03.js",
  "./subjects/it4172/data/lecture/ln04.js",
  "./subjects/it4172/data/lecture/ln05.js",
  "./subjects/it4172/data/theory-quiz.js",
  "./subjects/it4172/data/register.js",
  "./subjects/em1180/config.js",
  "./subjects/em1180/renderer.js",
  "./subjects/em1180/calculators.js",
  "./subjects/em1180/data/formulas.js",
  "./subjects/em1180/data/chapters/ch01.js",
  "./subjects/em1180/data/chapters/ch02.js",
  "./subjects/em1180/data/chapters/ch03.js",
  "./subjects/em1180/data/chapters/ch04.js",
  "./subjects/em1180/data/chapters/ch05.js",
  "./subjects/em1180/data/chapters/ch06.js",
  "./subjects/em1180/data/old-exams.js",
  "./subjects/em1180/data/generators.js",
  "./subjects/em1180/data/flashcards.js",
  "./subjects/em1180/data/theory-notes.js",
  "./subjects/em1180/data/lecture-notes.js",
  "./subjects/em1180/data/theory-quiz.js",
  "./subjects/em1180/data/register.js"
];
// PRECACHE:END

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => Promise.all(
        PRECACHE_URLS.map(url =>
          fetch(url, { cache: "no-cache" }).then(res => {
            if (res && res.ok) return cache.put(url, res);
          })
        )
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith("study-hub-") && k !== CACHE_NAME).map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const isStaticAsset = url.pathname.includes("/vendor/") || url.pathname.includes("/icons/");
  if (isStaticAsset) {
    event.respondWith(
      caches.match(req).then(cached => cached || fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then(hit => hit || caches.match("./index.html")))
  );
});
