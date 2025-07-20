import { NextResponse } from 'next/server';
import { getSimplifiedProducts } from '@/app/actions/products/getSimplifiedAllProducts';

export async function GET(req: Request) {
    try {

        // Ejemplo ruta /api/chatbot/products?name=ryzen&minPrice=100000&maxPrice=400000, puede no especificar minPrice o maxPrice
        const { searchParams } = new URL(req.url);

        const name = searchParams.get('name') || undefined;
        const categoryId = searchParams.get('categoryId');
        const minPrice = searchParams.get('minPrice');
        const maxPrice = searchParams.get('maxPrice');

        const params = {
            name,
            categoryId: categoryId ? parseInt(categoryId) : undefined,
            minPrice: minPrice ? parseFloat(minPrice) : undefined,
            maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
        };

        const result = await getSimplifiedProducts(params);

        return NextResponse.json({
            success: true,
            data: result,
        });
    } catch (error) {
        console.error('Error al obtener productos para chatbot:', error);

        return NextResponse.json(
            {
                success: false,
                message: 'Hubo un error al obtener los productos.',
            },
            { status: 500 }
        );
    }
}