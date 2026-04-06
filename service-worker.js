// Service Worker للـ PWA
const CACHE_NAME = 'bouslati-v2.0.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/login.html',
  '/test.html',
  '/guide.html',
  '/library.html',
  '/ask.html',
  '/css/main.css',
  '/css/home.css',
  '/css/login.css',
  '/css/test.css',
  '/css/guide.css',
  '/css/library.css',
  '/css/ask.css',
  '/js/navigation.js',
  '/js/login.js',
  '/js/security.js',
  '/js/loading.js',
  '/logo.png',
  '/in.png'
];

// التثبيت
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        return cache.addAll(urlsToCache);
      })
  );
  self.skipWaiting();
});

// التفعيل
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});

// Fetch
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache hit - return response
        if (response) {
          return response;
        }

        return fetch(event.request).then(
          response => {
            // Check if valid response
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response;
            }

            // Clone the response
            const responseToCache = response.clone();

            caches.open(CACHE_NAME)
              .then(cache => {
                cache.put(event.request, responseToCache);
              });

            return response;
          }
        );
      })
  );
});
