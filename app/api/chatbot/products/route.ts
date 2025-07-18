import { NextResponse } from 'next/server';
import { getSimplifiedAllProducts } from '@/app/actions/products/getSimplifiedAllProducts';

export async function GET() {
    try {
        const products = await getSimplifiedAllProducts();

        return NextResponse.json({
            success: true,
            data: products,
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