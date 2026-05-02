const CACHE = 'gid-v1';
const ASSETS = ['./', './index.html', './manifest.json', './icon-192.svg', './icon-512.svg'];

// ── Install: cache all assets ────────────────────────────────────────
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

// ── Activate: clean old caches ───────────────────────────────────────
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// ── Fetch: serve from cache, fallback to network ─────────────────────
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request))
  );
});

// ── Background Sync / Periodic Reminder ──────────────────────────────
// When the app is in background, the SW uses periodic background sync
// to schedule nudges (where supported by browser).
self.addEventListener('periodicsync', e => {
  if (e.tag === 'nag-reminder') {
    e.waitUntil(sendNagNotification());
  }
});

async function sendNagNotification() {
  // Check if there are tasks via postMessage with all clients first
  const clients = await self.clients.matchAll({ type: 'window' });

  // If app is open, let it handle its own nagging
  if (clients.length > 0) return;

  const SHAME = [
    "Your tasks are still waiting. What are you doing?",
    "You can't lead others if you can't manage yourself. Do the task.",
    "Every minute you delay is a minute borrowed from your future.",
    "GET. IT. DONE. — This app will not stop bothering you.",
    "Still pending. Still judging you. Still here.",
  ];

  const msg = SHAME[Math.floor(Math.random() * SHAME.length)];

  await self.registration.showNotification('⚠️ GET IT DONE', {
    body: msg,
    icon: './icon-192.svg',
    badge: './icon-192.svg',
    vibrate: [400, 100, 400, 100, 600],
    tag: 'gid-bg-nag',
    renotify: true,
    actions: [{ action: 'open', title: '📋 Open App' }]
  });
}

// ── Notification click ───────────────────────────────────────────────
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(clients => {
      for (const c of clients) {
        if ('focus' in c) return c.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});
