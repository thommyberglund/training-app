const CACHE_NAME = 'traningsapp-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json'
];

// Installera service worker och cacha filer
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
  self.skipWaiting();
});

// Aktivera service worker och rensa gamla cachear
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Intercepta nätverksförfrågningar
self.addEventListener('fetch', (event) => {
  // Skippa chrome-extension och andra icke-http(s) requests
  if (!event.request.url.startsWith('http')) {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Returnera från cache om tillgänglig, annars hämta från nätverk
        if (response) {
          return response;
        }

        return fetch(event.request).then((response) => {
          // Cacha inte om det inte är en lyckad respons
          if (!response || response.status !== 200 || response.type !== 'basic') {
            return response;
          }

          // Klona responsen för att kunna cacha och returnera
          const responseToCache = response.clone();

          caches.open(CACHE_NAME)
            .then((cache) => {
              cache.put(event.request, responseToCache);
            });

          return response;
        }).catch(() => {
          // Returnera en offline-sida om det finns en
          return caches.match('/');
        });
      })
  );
});
