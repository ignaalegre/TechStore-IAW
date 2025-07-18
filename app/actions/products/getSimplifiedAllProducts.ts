'use server';
import { db } from '@/lib/db';
export async function getSimplifiedAllProducts() {
  try {
const products = await db.product.findMany({
  select: {
    name: true,
    price: true,
    category: {
      select: {
        name: true,
      },
    },
  },
});
console.log('Enviando productos simplificados:', products);
    return { data: products };
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return { error: 'Error interno del servidor', status: 500 };
  }
}