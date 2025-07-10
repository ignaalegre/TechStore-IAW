'use server'

import { authOptions } from '@/lib/authOptions'
import { db } from '@/lib/db'
import { Session } from 'inspector/promises'
import { getServerSession } from 'next-auth'
import webpush from 'web-push'

webpush.setVapidDetails(
  'mailto:your-email@example.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)

let subscription: webpush.PushSubscription | null = null

export async function subscribeUser(sub: webpush.PushSubscription) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return { success: false, error: 'No autorizado' }
  }

  const { endpoint, keys } = sub;

  try {
    await db.pushSubscription.upsert({
      where: { endpoint },
      update: {
        auth: keys.auth,
        p256dh: keys.p256dh,
        userId: session.user.id,
      },
      create: {
        endpoint,
        auth: keys.auth,
        p256dh: keys.p256dh,
        userId: session.user.id,
      },
    })

    return { success: true }
  } catch (error) {
    console.error('Error al guardar suscripción push:', error)
    return { success: false, error: 'Error al guardar suscripción' }
  }
}

export async function deleteAllSubscriptions() {
  const session = await getServerSession(authOptions)

  if (!session) {
    return { success: false, error: 'No autorizado' }
  }

  try {
    await db.pushSubscription.deleteMany({
      where: { userId: session.user.id },
    })

    return { success: true }
  } catch (error) {
    console.error('Error al eliminar suscripciones:', error)
    return { success: false, error: 'Error al desuscribirse' }
  }
}

export async function unsubscribeUserByEndpoint(endpoint: string) {
  const session = await getServerSession(authOptions)
  if (!session) {
    throw new Error('No autenticado')
  }

  try {
    await db.pushSubscription.deleteMany({
      where: {
        userId: session.user.id,
        endpoint,
      },
    })

    return { success: true }
  } catch (error) {
    console.error("Error al desuscribir:", error)
    return { success: false, error: "No se pudo eliminar la suscripción" }
  }
}

export async function sendNotification(message: string) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return { success: false, error: 'No autorizado' };
  }

  if (session.user.role != 'ADMIN') {
    return { success: false, error: 'Prohibido' };
  }

  const allSubscriptions = await db.pushSubscription.findMany();

  if (allSubscriptions.length === 0) {
    return { success: false, error: 'No hay suscripciones registradas' };
  }

  const payload = JSON.stringify({
    title: 'TechStore',
    body: message,
    icon: '/shopping.jpeg',
  });

  const results = await Promise.allSettled(
    allSubscriptions.map((sub) =>
      webpush.sendNotification(
        {
          endpoint: sub.endpoint,
          keys: {
            auth: sub.auth,
            p256dh: sub.p256dh,
          },
        },
        payload
      )
    )
  );

  // Limpiar suscripciones inválidas (por ejemplo, cuando el navegador las elimina)
  const failed = results
    .map((result, index) => ({ result, sub: allSubscriptions[index] }))
    .filter((r) => r.result.status === 'rejected');

  for (const { sub } of failed) {
    console.warn(`Eliminando suscripción inválida: ${sub.endpoint}`);
    await db.pushSubscription.delete({
      where: { endpoint: sub.endpoint },
    });
  }

  return {
    success: true,
    sent: results.length - failed.length,
    failed: failed.length,
  };
}

export async function notifyProductToSubscribers(productId: number) {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== 'ADMIN') {
    return { success: false, error: 'No autorizado' }
  }

  const product = await db.product.findUnique({
    where: { id: productId },
  })

  if (!product) {
    return { success: false, error: 'Producto no encontrado' }
  }

  const allSubscriptions = await db.pushSubscription.findMany()

  if (allSubscriptions.length === 0) {
    return { success: false, error: 'No hay suscriptores' }
  }

  const payload = JSON.stringify({
    title: 'Nuevo producto en TechStore',
    body: `${product.name} de ${product.manufacturer} ya está disponible!`,
    icon: '/shopping.jpeg',
    url: `/products/${product.id}`,
  })

  const results = await Promise.allSettled(
    allSubscriptions.map((sub) =>
      webpush.sendNotification(
        {
          endpoint: sub.endpoint,
          keys: {
            auth: sub.auth,
            p256dh: sub.p256dh,
          },
        },
        payload
      )
    )
  )

  // Limpia las suscripciones inválidas
  const failed = results
    .map((res, idx) => ({ res, sub: allSubscriptions[idx] }))
    .filter((r) => r.res.status === 'rejected')

  for (const { sub } of failed) {
    console.warn(`Suscripción inválida: ${sub.endpoint}`)
    await db.pushSubscription.delete({ where: { endpoint: sub.endpoint } })
  }

  return {
    success: true,
    sent: results.length - failed.length,
    failed: failed.length,
  }
}