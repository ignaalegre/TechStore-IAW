// app/api/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { Preference } from 'mercadopago';
import { mercadopago } from '@/lib/mercadopago';
import { PreferenceCreateData } from 'mercadopago/dist/clients/preference/create/types';
import { db } from '@/lib/db';

export async function POST(req: NextRequest) {
    const body = await req.json();

    const { items, userId } = body;

    try {

        const order = await db.order.create({
            data: {
                status: 'CREATED',
                userId: userId,
                items: {
                    create: items.map((item: any) => ({
                        product: {
                            connect: { id: Number(item.id) } // debe incluirse en el body
                        },
                        quantity: item.quantity
                    }))
                }
            },
            include: {
                items: true
            }
        });

        // 2. Crear preferencia en Mercado Pago
        const preferenceArgs: PreferenceCreateData = {
            body: {
                items: items.map((item: any) => ({
                    title: item.title,
                    unit_price: item.unit_price,
                    quantity: item.quantity,
                    currency_id: 'ARS'
                })),
                back_urls: {
                    success: 'https://www.google.com/',
                    failure: 'https://www.google.com/',
                    pending: 'https://www.google.com/',
                },
                auto_return: 'approved',
                metadata: {
                    orderId: order.id
                },
                notification_url: 'https://cr4fl21p-3000.brs.devtunnels.ms/api/mercadopago/payments'
            }
        };

        const preference = await new Preference(mercadopago).create(preferenceArgs);

        return NextResponse.json({ init_point: preference.init_point! });
    } catch (error) {
        console.error('Error creando preferencia y orden:', error);
        return NextResponse.json({ error: 'Error al generar la orden y la preferencia' }, { status: 500 });
    }
}




