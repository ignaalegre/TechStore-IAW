'use server';

import { db } from '@/lib/db';

export async function getOrderById(id: string) {
    const orderId = parseInt(id, 10);

    if (isNaN(orderId)) {
        return { error: 'ID inválido', status: 400 };
    }

    try {
        const order = await db.order.findUnique({
            where: { id: orderId },
            include: {
                items: {
                    include: {
                        product: true, // Incluye información del producto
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

        if (!order) {
            return { error: 'Orden no encontrada', status: 404 };
        }

        return { data: order };
    } catch (error) {
        console.error('Error al obtener la orden por ID:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}