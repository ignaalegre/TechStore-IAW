// app/actions/orderActions.ts
'use server';

import { db } from '@/lib/db';
import { mercadopago } from '@/lib/mercadopago';
import { Preference } from 'mercadopago';
import { PreferenceCreateData } from 'mercadopago/dist/clients/preference/create/types';

type CreateOrderItem = {
    id: number;           // product ID
    quantity: number;
    title: string;
    unit_price: number;
};

export async function createOrderAndPreference(userId: number, items: CreateOrderItem[]) {
    try {
        // 1. Crear orden en la base de datos
        const order = await db.order.create({
            data: {
                status: 'CREATED',
                userId,
                items: {
                    create: items.map((item) => ({
                        product: {
                            connect: { id: item.id },
                        },
                        quantity: item.quantity,
                    })),
                },
            },
            include: {
                items: true,
            },
        });

        // 2. Crear preferencia de Mercado Pago
        const preferenceArgs: PreferenceCreateData = {
            body: {
                items: items.map((item) => ({
                    id: String(item.id),
                    title: item.title,
                    unit_price: item.unit_price,
                    quantity: item.quantity,
                    currency_id: 'ARS',
                })),
                back_urls: {
                    success: 'https://www.google.com/',
                    failure: 'https://www.google.com/',
                    pending: 'https://www.google.com/',
                },
                auto_return: 'approved',
                metadata: {
                    orderId: order.id,
                }
            },
        };

        const preference = await new Preference(mercadopago).create(preferenceArgs);

        return { init_point: preference.init_point!, orderId: order.id };
    } catch (error) {
        console.error('Error creando preferencia y orden:', error);
        return { error: 'Error al generar la orden y la preferencia', status: 500 };
    }
}
