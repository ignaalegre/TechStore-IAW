'use server';

import { db } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';

export async function createProduct(formData: FormData) {

    const session = await getServerSession(authOptions);

    if (!session) {
        return { error: 'No autorizado', status: 401 };
    }

    if (session.user.role != 'ADMIN') {
        return { error: 'Prohibido', status: 403 };
    }

    const name = formData.get('name') as string;
    const manufacturer = formData.get('manufacturer') as string;
    const model = formData.get('model') as string;
    const description = formData.get('description') as string;
    const price = parseFloat(formData.get('price') as string);
    const image = formData.get('image') as string;
    const categoryId = parseInt(formData.get('categoryId') as string);

    if (!name || !manufacturer || !model || !description || isNaN(price) || !image || isNaN(categoryId)) {
        return { error: 'Todos los campos son obligatorios.' };
    }

    try {
        await db.product.create({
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

        // Revalida la ruta de productos si es necesario
        revalidatePath('/admin/products');

        return { success: true };
    } catch (error) {
        console.error('Error al crear producto:', error);
        return { error: 'Error interno al crear el producto.' };
    }
}