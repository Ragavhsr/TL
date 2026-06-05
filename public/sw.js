/**
 * Service Worker for Offline Capabilities & Booking Sync Cache
 */

const CACHE_NAME = 'portal-v1';
const ASSETS_TO_CACHE = [
  '/',
  '/index.html'
];

// Install Event
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('[Service Worker] Pre-caching core portal shell');
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting())
  );
});

// Activate Event
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            console.log('[Service Worker] Cleaning old cache:', key);
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch Event - Cache First with Network Fallback
self.addEventListener('fetch', (event) => {
  // Never intercept /api/ requests or non-GET requests
  if (event.request.method !== 'GET' || event.request.url.includes('/api/')) {
    return;
  }

  // Only intercept same-origin requests to prevent interference with external scripts/APIs
  if (event.request.url.startsWith(self.location.origin)) {
    event.respondWith(
      caches.match(event.request).then((cachedResponse) => {
        if (cachedResponse) {
          // Fetch updated version in background to refresh cache (stale-while-revalidate)
          fetch(event.request).then((networkResponse) => {
            if (networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => cache.put(event.request, networkResponse));
            }
          }).catch(() => {/* Ignore background fetch failures */});
          
          return cachedResponse;
        }

        return fetch(event.request).then((networkResponse) => {
          // Only cache good GET responses with basic type to prevent opaque-filtering leak
          if (!networkResponse || networkResponse.status !== 200 || networkResponse.type !== 'basic') {
            return networkResponse;
          }

          const responseToCache = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => {
            cache.put(event.request, responseToCache);
          });

          return networkResponse;
        }).catch((err) => {
          console.log('[Service Worker] Network request failed:', err);
          
          // Only serve the index.html SPA shell fallback for document navigations
          const isHtmlRequest = event.request.mode === 'navigate' || 
            (event.request.headers.get('accept') && event.request.headers.get('accept').includes('text/html'));
          
          if (isHtmlRequest) {
            return caches.match('/');
          }
          
          // Let resources like stylesheets and scripts fail cleanly without returning deceptive HTML strings
          return null;
        });
      })
    );
  }
});

// Background Sync capability or custom push messages
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SYNC_BOOKINGS') {
    console.log('[Service Worker] Sync signal received from main application');
    // Send message back to all clients
    self.clients.matchAll().then((clients) => {
      clients.forEach((client) => {
        client.postMessage({
          type: 'SYNC_COMPLETED',
          count: event.data.count,
          timestamp: new Date().toISOString()
        });
      });
    });
  }
});
