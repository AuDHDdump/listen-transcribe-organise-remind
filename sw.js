const CACHE_NAME = 'voice-agent-v1';

self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));

self.addEventListener('message', event => {
  if (event.data && event.data.type === 'SCHEDULE_NOTIFICATION') {
    const { id, title, body, delay } = event.data;
    setTimeout(() => {
      self.registration.showNotification(title, {
        body,
        icon: '/icon-192.png',
        badge: '/icon-192.png',
        tag: id,
        requireInteraction: true,
        actions: [
          { action: 'done', title: '✓ Done' },
          { action: 'snooze', title: '⏰ Snooze 15m' }
        ]
      });
    }, delay);
  }
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  if (event.action === 'snooze') {
    setTimeout(() => {
      self.registration.showNotification(event.notification.title, {
        body: event.notification.body + ' (snoozed)',
        tag: event.notification.tag + '-snooze',
        requireInteraction: true
      });
    }, 15 * 60 * 1000);
  } else {
    event.waitUntil(clients.openWindow('/'));
  }
});
