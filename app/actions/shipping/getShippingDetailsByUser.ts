'use server';

import { authOptions } from '@/lib/authOptions';
import { db } from '@/lib/db';
import { getServerSession } from 'next-auth';

export async function getShippingDetailsByUser() {
    const session = await getServerSession(authOptions);
    if (!session) throw new Error('Unauthorized');

    const userId = session.user.id;

    const user = await db.user.findUnique({
        where: { id: userId },
        include: {
            shippingDetails: true,
        },
    });

    if (!user || !user.shippingDetails) {
        return null; // No tiene datos de envío
    }

    return user.shippingDetails;
}