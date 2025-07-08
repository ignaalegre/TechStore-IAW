'use server';

import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function haveNonReadNotifications() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return { error: 'No autorizado', status: 401 };
  }

  const count = await db.notification.count({
    where: {
      userId: session.user.id,
      read: false,
    },
  });

  return { count };
}