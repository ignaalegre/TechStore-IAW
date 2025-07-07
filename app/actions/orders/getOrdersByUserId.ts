'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';

export async function getOrdersByUserId(userId: string) {
    const parsedUserId = parseInt(userId, 10);
    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    if (session.user.id != parsedUserId && session.user.role != 'ADMIN') {
        return { error: 'Prohibido', status: 403 };
    }

    if (isNaN(parsedUserId)) {
        return { error: 'ID de usuario inválido', status: 400 };
    }

    try {
        const orders = await db.order.findMany({
            where: { userId: parsedUserId },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
                user: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        surname: true,
                    },
                },
                shipping: true,
            },
        });

        if (!orders || orders.length === 0) {
            return { error: 'No se encontraron órdenes para este usuario', status: 404 };
        }

        return { data: orders };
    } catch (error) {
        console.error('Error al obtener las órdenes por userId:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}