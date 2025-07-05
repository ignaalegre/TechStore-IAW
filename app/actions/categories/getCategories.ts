'use server';

import { db } from '@/lib/db';

export async function getCategories() {
    try {
        const categories = await db.category.findMany();
        return { data: categories };
    } catch (error) {
        console.error('Error al obtener productos:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}