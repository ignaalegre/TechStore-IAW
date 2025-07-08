'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { notificationIdSchema } from '@/lib/validators/notificationSchema';

export async function markNotificationAsRead(formData: FormData) {
    const session = await getServerSession(authOptions);
    console.log('Session:', session);
    console.log('FormData:', formData);


    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    const notificationId = formData.get('notificationId');
    if (!notificationId || typeof notificationId !== 'string') {
        return { error: 'ID de notificación inválido', status: 400 };
    }
const rawData = {
  id: parseInt(notificationId, 10),
};
    const result = notificationIdSchema.safeParse(rawData);
    if (!result.success) {
        return {
            error: 'Datos inválidos',
            details: result.error.format(),
        };
    }
    const { id } = result.data;
    try { 
        const notification = await db.notification.update({
            where: { id },
            data: { read: true },
        });

        revalidatePath('/notifications');
        console.log('Notificación marcada como leída:', notification);
        return { notification };
    } catch (error) {
        console.error('Error al marcar la notificación como leída:', error);
        return { error: 'Error al marcar la notificación como leída', status: 500 };
    }

}