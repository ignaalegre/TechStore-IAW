'use server';
import { db } from '@/lib/db';
type GetProductsParams = {
  name?: string;
  categoryId?: number;
  minPrice?: number;
  maxPrice?: number;
}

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

export async function getSimplifiedProducts(params: GetProductsParams = {}) {
  const {
    name,
    categoryId,
    minPrice,
    maxPrice,
  } = params;

  // Validaciones
  if (categoryId !== undefined && (!Number.isInteger(categoryId) || categoryId <= 0)) {
    return { error: 'ID de categoría inválido', status: 400 };
  }

  if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
    return { error: 'El precio mínimo no puede ser mayor que el máximo', status: 400 };
  }

  // Paginación por defecto
  const page = 1;
  const pageSize = 100;

  try {
    const filters: any = {};
    filters.inStock = true;

    if (name && name.trim().length > 0) {
      filters.name = {
        contains: name.trim(),
        mode: 'insensitive',
      };
    }

    if (categoryId) {
      const categoryExists = await db.category.findUnique({
        where: { id: categoryId },
        select: { id: true },
      });

      if (!categoryExists) {
        return { error: 'Categoría no encontrada', status: 404 };
      }

      filters.categoryId = categoryId;
    }

    if (minPrice !== undefined || maxPrice !== undefined) {
      filters.price = {};
      if (minPrice !== undefined) filters.price.gte = minPrice;
      if (maxPrice !== undefined) filters.price.lte = maxPrice;
    }

    const skip = (page - 1) * pageSize;

    const products = await db.product.findMany({
      where: filters,
      select: {
        name: true,
        price: true,
        category: {
          select: {
            name: true,
          },
        },
      },
      skip,
    });

    return {
      data: products,
    };
  } catch (error) {
    console.error('Error al obtener productos:', error);
    return { error: 'Error interno del servidor', status: 500 };
  }
}