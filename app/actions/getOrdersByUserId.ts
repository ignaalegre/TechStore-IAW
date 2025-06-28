'use server';

import { db } from '@/lib/db';

export async function getOrdersByUserId(userId: string) {
    const parsedUserId = parseInt(userId, 10);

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
                        email: true,
                    },
                },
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