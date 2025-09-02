self.addEventListener("install", (event) => {
  self.skipWaiting()
})
self.addEventListener("activate", (event) => {
  self.clients.claim()
})
self.addEventListener("notificationclick", (event) => {
  event.notification.close()
  event.waitUntil(self.clients.openWindow("/tasks"))
})
// For server-initiated push, add a 'push' handler and a push subscription flow.
