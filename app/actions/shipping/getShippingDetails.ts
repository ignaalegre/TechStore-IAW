'use server';

import { db } from '@/lib/db';

export async function getShippingDetails(shippingId: number) {
    const shipping = await db.shippingDetails.findUnique({
        where: { id: shippingId },
    });

    if (!shipping) {
        return { error: 'Datos de envío no encontrados' };
    }

    return { data: shipping };
}