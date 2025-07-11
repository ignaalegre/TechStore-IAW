'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { productSchema } from '@/lib/validators/productSchema';

export async function toggleProduct(id: number) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    if (session.user.role !== 'ADMIN') {
        return { error: 'Prohibido', status: 403 };
    }


    try {
        // Obtener el valor actual de inStock
        const product = await db.product.findUnique({ where: { id }, select: { inStock: true } });
        if (!product) {
            return { error: 'Producto no encontrado', status: 404 };
        }

        const updatedProduct = await db.product.update({
            where: { id },
            data: {
                inStock: !product.inStock,
            },
        });

        revalidatePath('/admin/products');
        return { success: true, inStock: updatedProduct.inStock };
    } catch (error) {
        console.error('Error al editar producto:', error);
        return { error: 'Error interno al editar el producto.' };
    }
}