"use server";

import { authOptions } from "@/lib/authOptions";
import { db } from "@/lib/db";
import { getServerSession } from "next-auth";

export async function getDashboardStats() {

    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    if (session.user.role != 'ADMIN') {
        return { error: 'Prohibido', status: 403 };
    }

    try {
        const [
            totalProducts,
            totalOrders,
            pendingOrders,
            totalRevenue,
            recentOrders
        ] = await Promise.all([
            db.product.count(),

            db.order.count(),

            db.order.count({
                where: {
                    status: "PENDING",
                },
            }),

            db.order.aggregate({
                _sum: {
                    totalPrice: true,
                },
            }),

            db.order.findMany({
                orderBy: {
                    createdAt: "desc",
                },
                take: 3,
                include: {
                    user: {
                        select: {
                            name: true,
                            email: true,
                            surname: true,
                            id: true,
                        },
                    },
                    items: {
                        include: {
                            product: true,
                        },
                    },
                    shipping: true,
                },
            }),
        ]);

        return {
            data: {
                totalProducts,
                totalOrders,
                pendingOrders,
                totalRevenue: totalRevenue._sum.totalPrice || 0,
                recentOrders,
            },
        };
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        return {
            error: "No se pudieron obtener las estadísticas del dashboard.",
        };
    }
}