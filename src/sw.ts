/// <reference lib="webworker" />
import { cleanupOutdatedCaches, createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching'
import { NavigationRoute, registerRoute } from 'workbox-routing'

declare let self: ServiceWorkerGlobalScope

// The app shell (JS, CSS, HTML, icons) is precached; the list is injected at build time.
precacheAndRoute(self.__WB_MANIFEST)
cleanupOutdatedCaches()

// Client-side routes open the cached index.html, offline too. Server paths never do,
// and API responses (finance data included) are never cached.
registerRoute(
  new NavigationRoute(createHandlerBoundToURL('index.html'), {
    denylist: [/^\/api\//, /^\/ws\//, /^\/admin\//, /^\/static\//, /^\/media\//],
  }),
)

// ReloadPrompt asks the waiting worker to take over when the user clicks "Yangilash".
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') void self.skipWaiting()
})

// Phase 2: port the content-less push and notificationclick handlers from legacy sw.js.
