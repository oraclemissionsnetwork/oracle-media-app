const CACHE_NAME = 'oracle-media-pwa-v2';
const APP_SHELL = [
  './',
  './index.html',
  './config.js',
  './manifest.json',
  './favicon.png',
  './apple-touch-icon.png',
  './oracle-media-logo.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first for HTML/config/manifest so installed apps receive updates automatically
function isDynamicShellRequest(req) {
  const url = new URL(req.url);
  if (req.mode === 'navigate') return true;
  return /\/(index\.html|config\.js|manifest\.json)?$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);

  // Never cache Firebase RTDB / live sync / Jitsi requests
  if (
    url.hostname.includes('firebaseio.com') ||
    url.hostname.includes('firebasedatabase.app') ||
    url.hostname.includes('meet.jit.si')
  ) {
    return;
  }

  if (isDynamicShellRequest(event.request)) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request).then((c) => c || caches.match('./index.html')))
    );
    return;
  }

  // Cache-first with background refresh for static assets (icons, logos)
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const fetchPromise = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || fetchPromise;
    })
  );
});

// Handle messages from the app (instant updates & device notifications)
self.addEventListener('message', (event) => {
  const data = event.data || {};
  if (data.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }
  if (data.type === 'SHOW_NOTIFICATION' && self.registration && self.registration.showNotification) {
    const title = data.title || 'Oracle Media';
    const options = {
      body: data.body || '',
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      tag: data.tag || ('om-' + Date.now()),
      renotify: Boolean(data.renotify),
      requireInteraction: Boolean(data.requireInteraction),
      vibrate: data.vibrate || [160, 80, 160],
      data: {
        targetTab: data.targetTab || 'messages',
        threadId: data.threadId || null,
        callId: data.callId || null
      }
    };
    event.waitUntil(self.registration.showNotification(title, options));
  }
});

// Focus or open the app when a notification is tapped
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const payload = event.notification.data || {};
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clients) => {
      for (const client of clients) {
        if ('focus' in client) {
          client.postMessage({ type: 'NOTIFICATION_CLICK', data: payload });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        const q = payload.targetTab ? `?tab=${encodeURIComponent(payload.targetTab)}` : '';
        return self.clients.openWindow('./' + q);
      }
    })
  );
});

// Ready for future Web Push payloads
self.addEventListener('push', (event) => {
  let payload = { title: 'Oracle Media', body: 'You have a new update.' };
  try {
    if (event.data) payload = Object.assign(payload, event.data.json());
  } catch (_) {
    if (event.data) payload.body = event.data.text();
  }
  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      data: { targetTab: payload.targetTab || 'messages' }
    })
  );
});
