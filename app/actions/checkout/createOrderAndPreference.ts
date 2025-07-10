'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { mercadopago } from '@/lib/mercadopago';
import { Preference } from 'mercadopago';
import { PreferenceCreateData } from 'mercadopago/dist/clients/preference/create/types';
import { getServerSession } from 'next-auth';
import { PRECIO_ENVIO_GRATIS } from '@/lib/shippingUtils';
import { getShippingDetailsByUser } from '../shipping/getShippingDetailsByUser';

type CreateOrderItem = {
    id: number;
    quantity: number;
    title: string;
    unit_price: number;
};

export async function createOrderAndPreference(
    items: CreateOrderItem[]
) {
    const session = await getServerSession(authOptions);
    if (!session) throw new Error('Unauthorized');

    const userId = session.user.id;

    try {
        const shipping = await getShippingDetailsByUser();

        if (!shipping) {
            return { error: 'Datos de envío inválidos', status: 400 };
        }

        const productsTotal = items.reduce(
            (total, item) => total + item.unit_price * item.quantity,
            0
        );

        const freeShipping = productsTotal > PRECIO_ENVIO_GRATIS;
        const shippingFee = freeShipping ? 0 : shipping.shippingFee;
        const totalPrice = productsTotal + shippingFee;

        // Transacción: update shipping + crear order + orderItems
        const [updatedShipping, order] = await db.$transaction([
            // Deslinkear shipping del usuario
            db.shippingDetails.update({
                where: { id: shipping.id },
                data: {
                    userId: null,
                },
            }),
            // Crear orden y vincular el shipping
            db.order.create({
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
            }),
        ]);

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