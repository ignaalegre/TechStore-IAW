'use server';

import { db } from '@/lib/db';

type GetProductsParams = {
    name?: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    page?: number;
    pageSize?: number;
    sort?: string;
    inStock?: boolean;
};

export async function getProducts(params: GetProductsParams = {}) {
    const {
        name,
        categoryId,
        minPrice,
        maxPrice,
        page = 1,
        pageSize = 10,
        sort,
        inStock,
    } = params;

    // Validaciones
    if (!Number.isInteger(page) || page < 1) {
        return { error: 'Número de página inválido', status: 400 };
    }

    if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
        return { error: 'Tamaño de página inválido', status: 400 };
    }

    if (categoryId !== undefined && (!Number.isInteger(categoryId) || categoryId <= 0)) {
        return { error: 'ID de categoría inválido', status: 400 };
    }

    if (minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice) {
        return { error: 'El precio mínimo no puede ser mayor que el máximo', status: 400 };
    }

    try {
        let orderBy: any = undefined;

        if (sort) {
            switch (sort) {
                case 'name-asc':
                    orderBy = { name: 'asc' };
                    break;
                case 'name-desc':
                    orderBy = { name: 'desc' };
                    break;
                case 'price-asc':
                    orderBy = { price: 'asc' };
                    break;
                case 'price-desc':
                    orderBy = { price: 'desc' };
                    break;
                default:
                    return { error: 'Parámetro de ordenamiento inválido', status: 400 };
            }
        }

        const filters: any = {};
        if (typeof inStock === 'boolean') {
            filters.inStock = inStock;
        }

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

        const [products, total] = await Promise.all([
            db.product.findMany({
                where: filters,
                skip,
                take: pageSize,
                orderBy,
            }),
            db.product.count({
                where: filters,
            }),
        ]);

        const totalPages = Math.ceil(total / pageSize);

        return {
            data: products,
            pagination: {
                total,
                totalPages,
                currentPage: page,
                pageSize,
            },
        };
    } catch (error) {
        console.error('Error al obtener productos:', error);
        return { error: 'Error interno del servidor', status: 500 };
    }
}
