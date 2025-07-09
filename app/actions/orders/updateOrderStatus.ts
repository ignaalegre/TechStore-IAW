'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';
import type { OrderStatus } from '@prisma/client';

export async function updateOrderStatus(id: string, newStatus: OrderStatus) {
    const allowedStatuses: OrderStatus[] = ["CREATED", "SUCCESS", "PENDING", "FAILED"];
if (!allowedStatuses.includes(newStatus)) {
    return { error: "Estado inválido", status: 400 };
}
    const orderId = parseInt(id, 10);
    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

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

        if (session.user.id != order.userId && session.user.role != 'ADMIN') {
            return { error: 'Prohibido', status: 403 };
        }

        await db.order.update({
        where: { id: orderId },
        data: { status: newStatus as OrderStatus },

});
    } catch (error) {
        console.error('Error al obtener la orden por ID:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}