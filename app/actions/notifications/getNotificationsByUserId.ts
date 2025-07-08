'use server';

import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function getNotificationsByUser() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return { error: 'No autorizado', status: 401 };
  }

  try {
    const notifications = await db.notification.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: 'desc' },
    });

    return { notifications };
  } catch (error) {
    console.error('Error al obtener notificaciones:', error);
    return { error: 'Error al obtener notificaciones', status: 500 };
  }
}