'use server';

import { db } from '@/lib/db';

export async function getAllProducts() {
  try {
    const products = await db.product.findMany();
    return { data: products };
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return { error: 'Error interno del servidor', status: 500 };
  }
}