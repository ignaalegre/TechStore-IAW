'use server';

import { db } from '@/lib/db';

export async function getCategoryBySlug(slug: string) {
    try {
        const category = await db.category.findUnique({
            where: { slug },
        });

        if (!category) {
            return { error: 'Categoría no encontrada', status: 404 };
        }

        return { data: category };
    } catch (error) {
        console.error('Error al obtener categoría por slug:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}
