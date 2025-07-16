'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { getOrdersByUserIdSchema } from '@/lib/validators/getOrdersByUserIdSchema';
import { getServerSession } from 'next-auth';

export async function getOrdersByUserId(rawPage: unknown = 1, rawLimit: unknown = 10) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    const result = getOrdersByUserIdSchema.safeParse({ page: rawPage, limit: rawLimit });
    if (!result.success) {
        return {
            error: 'Parámetros inválidos',
            issues: result.error.format(),
            status: 400,
        };
    }

    const { page, limit } = result.data;

    const skip = (page - 1) * limit;

    try {
        const [orders, total] = await Promise.all([
            db.order.findMany({
                where: { userId: session.user.id },
                orderBy: { orderDate: 'desc' },
                skip,
                take: limit,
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
                            name: true,
                            surname: true,
                        },
                    },
                    shipping: true
                },
            }),
            db.order.count({ where: { userId: session.user.id } }),
        ]);

        if (!orders || orders.length === 0) {
            return { error: 'No se encontraron órdenes para este usuario', status: 404 };
        }

        return {
            data: orders,
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    } catch (error) {
        console.error('Error al obtener las órdenes por userId:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}
