'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { productSchema } from '@/lib/validators/productSchema';

export async function updateProduct(id: number, formData: FormData) {
    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    if (session.user.role !== 'ADMIN') {
        return { error: 'Prohibido', status: 403 };
    }

    const rawData = {
        name: formData.get('name'),
        manufacturer: formData.get('manufacturer'),
        model: formData.get('model'),
        description: formData.get('description'),
        price: formData.get('price'),
        image: formData.get('image'),
        categoryId: formData.get('categoryId'),
    };

    const result = productSchema.safeParse(rawData);

    if (!result.success) {
        return {
            error: 'Datos inválidos',
            details: result.error.format(),
        };
    }

    const { name, manufacturer, model, description, price, image, categoryId } = result.data;

    try {
        await db.product.update({
            where: { id },
            data: {
                name,
                manufacturer,
                model,
                description,
                price,
                image,
                categoryId,
            },
        });

        revalidatePath('/admin/products');
        return { success: true };
    } catch (error) {
        console.error('Error al editar producto:', error);
        return { error: 'Error interno al editar el producto.' };
    }
}