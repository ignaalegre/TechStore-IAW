'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { getOrdersSchema } from '@/lib/validators/getOrdersSchema';
import { getServerSession } from 'next-auth';

export async function getOrders(input: unknown) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    if (session.user.role != 'ADMIN') {
        return { error: 'Prohibido', status: 403 };
    }

    const parse = getOrdersSchema.safeParse(input);
    if (!parse.success) {
        return { error: 'Parámetros inválidos', issues: parse.error.format(), status: 400 };
    }

    const {
        status,
        startDate,
        endDate,
        minTotal,
        maxTotal,
        productName,
        userEmail,
        sortBy = 'orderDate',
        sortOrder = 'desc',
        page,
        pageSize,
    } = parse.data;

    try {
        const filters: any = {};

        if (status) filters.status = status;
        if (startDate || endDate) {
            filters.orderDate = {};
            if (startDate) filters.orderDate.gte = new Date(startDate);
            if (endDate) filters.orderDate.lte = new Date(endDate);
        }
        if (minTotal || maxTotal) {
            filters.totalPrice = {};
            if (minTotal !== undefined) filters.totalPrice.gte = minTotal;
            if (maxTotal !== undefined) filters.totalPrice.lte = maxTotal;
        }

        if (userEmail) {
            const user = await db.user.findUnique({
                where: { email: userEmail },
                select: { id: true },
            });

            if (!user) {
                return { error: 'Usuario no encontrado', status: 404 };
            }

            filters.userId = user.id;
        }

        // Subquery si se filtra por producto
        let orderIdsWithProduct: number[] | undefined;
        if (productName) {
            const matchingOrders = await db.orderItem.findMany({
                where: {
                    product: {
                        name: {
                            contains: productName,
                            mode: 'insensitive',
                        },
                    },
                },
                select: { orderId: true },
            });

            orderIdsWithProduct = matchingOrders.map((o) => o.orderId);
            filters.id = { in: orderIdsWithProduct };
        }

        const skip = (page - 1) * pageSize;

        const [orders, total] = await Promise.all([
            db.order.findMany({
                where: filters,
                include: {
                    user: {
                        select: {
                            name: true,
                            surname: true,
                            id: true,
                            email: true,
                        }
                    },
                    items: {
                        include: { product: true },
                    },
                    shipping: true,
                },
                orderBy: {
                    [sortBy]: sortOrder,
                },
                skip,
                take: pageSize,
            }),
            db.order.count({
                where: filters,
            }),
        ]);

        const totalPages = Math.ceil(total / pageSize);

        return {
            data: orders,
            pagination: {
                total,
                totalPages,
                currentPage: page,
                pageSize,
            },
        };
    } catch (error) {
        console.error('Error al obtener órdenes:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}