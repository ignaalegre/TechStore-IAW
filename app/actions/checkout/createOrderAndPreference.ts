'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { mercadopago } from '@/lib/mercadopago';
import { Preference } from 'mercadopago';
import { PreferenceCreateData } from 'mercadopago/dist/clients/preference/create/types';
import { getServerSession } from 'next-auth';
import { PRECIO_ENVIO_GRATIS } from '@/lib/shippingUtils';

type CreateOrderItem = {
    id: number;
    quantity: number;
    title: string;
    unit_price: number;
};

export async function createOrderAndPreference(
    items: CreateOrderItem[],
    shippingId: number
) {
    const session = await getServerSession(authOptions);
    if (!session) throw new Error('Unauthorized');

    const userId = session.user.id;

    try {
        // 1. Validar que el shippingId exista y no esté asociado a una orden
        const shipping = await db.shippingDetails.findUnique({
            where: { id: shippingId },
            include: { order: true },
        });

        if (!shipping) {
            return { error: 'Datos de envío inválidos', status: 400 };
        }

        if (shipping.order) {
            return { error: 'Los datos de envío ya fueron usados en otra orden', status: 400 };
        }

        // 2. Calcular el total
        const productsTotal = items.reduce(
            (total, item) => total + item.unit_price * item.quantity,
            0
        );

        const freeShipping = productsTotal > PRECIO_ENVIO_GRATIS;
        const shippingFee = freeShipping ? 0 : shipping.shippingFee;
        const totalPrice = productsTotal + shippingFee;

        // 3. Crear la orden
        const order = await db.order.create({
            data: {
                status: 'CREATED',
                userId,
                totalPrice,
                shippingId: shipping.id,
                items: {
                    create: items.map((item) => ({
                        product: { connect: { id: item.id } },
                        quantity: item.quantity,
                    })),
                },
            },
            include: {
                items: true,
            },
        });

        // 4. Crear preferencia de Mercado Pago
        const preferenceArgs: PreferenceCreateData = {
            body: {
                items: [
                    ...items.map((item) => ({
                        id: String(item.id),
                        title: item.title,
                        unit_price: item.unit_price,
                        quantity: item.quantity,
                        currency_id: 'ARS',
                    })),
                    ...(shippingFee > 0
                        ? [{
                            id: 'envio',
                            title: `Envío (${shipping.shippingMethod})`,
                            unit_price: shippingFee,
                            quantity: 1,
                            currency_id: 'ARS',
                        }]
                        : []),
                ],
                back_urls: {
                    success: `${process.env.BACK_BASE_URL}/orders/${order.id}`,
                    failure: `${process.env.BACK_BASE_URL}/orders/${order.id}`,
                    pending: `${process.env.BACK_BASE_URL}/orders/${order.id}`,
                },
                auto_return: 'approved',
                metadata: {
                    orderId: order.id,
                },
            },
        };

        const preference = await new Preference(mercadopago).create(preferenceArgs);

        return { init_point: preference.init_point!, orderId: order.id };
    } catch (error) {
        console.error('Error creando preferencia y orden:', error);
        return {
            error: 'Error al generar la orden y la preferencia',
            status: 500,
        };
    }
}