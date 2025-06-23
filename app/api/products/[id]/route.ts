import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import type { NextRequest } from 'next/server';

export async function GET(
    req: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    const productId = parseInt((await params).id, 10);

    if (isNaN(productId)) {
        return NextResponse.json({ error: 'ID inválido' }, { status: 400 });
    }

    try {
        const product = await db.product.findUnique({
            where: { id: productId },
        });

        if (!product) {
            return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
        }

        return NextResponse.json(product);
    } catch (error) {
        console.error('Error al obtener producto por ID:', error);
        return NextResponse.json({ error: 'Error interno del servidor' }, { status: 500 });
    }
}
