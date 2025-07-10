self.addEventListener('push', function (event) {
  if (event.data) {
    const data = event.data.json()

    const options = {
      body: data.body,
      icon: data.icon || '/icon.png',
      badge: '/shopping.jpeg',
      vibrate: [100, 50, 100],
      data: {
        url: data.url || '/notifications', // URL personalizada si viene
        dateOfArrival: Date.now(),
      },
    }

    event.waitUntil(
      self.registration.showNotification(data.title || 'TechStore', options)
    )
  }
})

self.addEventListener('notificationclick', function (event) {
  event.notification.close()

  const destination = event.notification.data?.url || '/notifications'

  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clientList) {
      for (const client of clientList) {
        // Si ya hay una ventana abierta en la URL deseada, enfocarla
        if (client.url.includes(destination) && 'focus' in client) {
          return client.focus()
        }
      }
      // Sino, abrir una nueva pestaña
      if (clients.openWindow) {
        return clients.openWindow(destination)
      }
    })
  )
})