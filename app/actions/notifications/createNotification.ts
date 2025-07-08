'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { notificationSchema } from '@/lib/validators/notificationSchema';

export async function createNotification(formData: FormData) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    if (session.user.role !== 'ADMIN') {
        return { error: 'Prohibido', status: 403 };
    }

    const rawData = {
        userId: formData.get('userId'),
        message: formData.get('message'),
        read: formData.get('read') === 'true',
        orderId: formData.get('orderId') ? parseInt(formData.get('orderId') as string, 10) : undefined,
    };

    const result = notificationSchema.safeParse(rawData);

    if (!result.success) {
        return {
            error: 'Datos inválidos',
            details: result.error.format(),
        };
    }

    const { userId, message, read, orderId } = result.data;

    try {
const notification = await db.notification.create({
  data: {
    userId,
    message,
    read,
    orderId,  // ✅ pasar el campo directo para evitar el error
  },
});

        revalidatePath('/notifications');

        return { notification };
    } catch (error) {
        console.error('Error al crear la notificación:', error);
        return { error: 'Error al crear la notificación', status: 500 };
    }
}


