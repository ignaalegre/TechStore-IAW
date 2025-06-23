import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
    try {
        const products = await db.product.findMany({
            orderBy: { createdAt: 'desc' },
        });

        return NextResponse.json(products);
    } catch (error) {
        console.error('Error al obtener productos:', error);
        return new NextResponse('Error interno del servidor', { status: 500 });
    }
}