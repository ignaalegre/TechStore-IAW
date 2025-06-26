import { NextRequest, NextResponse } from 'next/server';
import { Payment } from 'mercadopago'
import { mercadopago } from '@/lib/mercadopago';
import { verifySignature } from '@/lib/verifySignature';
import { db } from '@/lib/db'

export async function POST(req: NextRequest) {
    const xSignature = req.headers.get('x-signature');
    const xRequestId = req.headers.get('x-request-id');

    if (!xSignature || !xRequestId) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();

    const isValid = await verifySignature(xSignature, xRequestId, body);

    if (!isValid) {
        return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    try {
        const dataId = body.data.id;

        const payment = await new Payment(mercadopago).get({ id: dataId });

        const orderId = payment.metadata.order_id;
        const status = payment.status; // puede ser: "approved", "pending", "rejected", etc.

        // Mapeo de estados de MercadoPago a tu enum de Prisma
        let orderStatus: 'SUCCESS' | 'PENDING' | 'FAILED';

        if (status === 'approved') {
            orderStatus = 'SUCCESS';
        } else if (status === 'in_process' || status === 'pending') {
            orderStatus = 'PENDING';
        } else {
            orderStatus = 'FAILED';
        }

        // Actualizar orden en la base de datos
        await db.order.update({
            where: { id: Number(orderId) },
            data: { status: orderStatus }
        });

        return new NextResponse(null, { status: 200 });

    } catch (error) {
        console.error('Error actualizando la orden:', error);
        return NextResponse.json({ error: 'Error al procesar la notificación' }, { status: 500 });
    }
}