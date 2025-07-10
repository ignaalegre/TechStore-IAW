'use server';

import { db } from '@/lib/db';

export async function getProductById(id: string) {
    const productId = parseInt(id, 10);

    if (isNaN(productId)) {
        return { error: 'ID inválido', status: 400 };
    }

    try {
        const product = await db.product.findUnique({
            where: { id: productId },
            include: {
                category: {
                    select: {
                        slug: true,
                        name: true
                    }
                }
            }
        });

        if (!product) {
            return { error: 'Producto no encontrado', status: 404 };
        }

        return { data: product };
    } catch (error) {
        console.error('Error al obtener producto por ID:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}