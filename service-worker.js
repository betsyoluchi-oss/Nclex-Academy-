const CACHE="nclex-academy-v8";
const FILES=["./","./index.html","./manifest.json","./courses.json","./question-bank.js","./question-bank/index.json","./question-bank/batch-001-fluid-electrolytes.json","./question-bank/batch-002-fundamentals-safety-infection.json","./question-bank/batch-003-medication-safety.json","./question-bank/batch-004-respiratory-care.json","./question-bank/batch-005-cardiovascular-cerebrovascular.json","./question-bank/batch-006-endocrine-diabetes.json","./question-bank/batch-007-maternal-obstetric-emergencies.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES))));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k))))));
self.addEventListener("fetch",event=>event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request))));
