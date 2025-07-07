'use server';

import { db } from '@/lib/db';
import { authOptions } from '@/lib/authOptions';
import { getServerSession } from 'next-auth';
import { ShippingSchema } from '@/lib/validators/shippingSchema';


export async function createShippingDetails(formData: FormData) {
    const session = await getServerSession(authOptions);
    if (!session) throw new Error('Unauthorized');

    const data = {
        address: formData.get('address'),
        phone: formData.get('phone'),
        city: formData.get('city'),
        postalCode: formData.get('postalCode'),
        provincia: formData.get('provincia'),
        shippingMethod: formData.get('shippingMethod'),
        shippingFee: Number(formData.get('shippingFee')),
    };

    const result = ShippingSchema.safeParse(data);

    if (!result.success) {
        const errors = result.error.format();
        return {
            success: false,
            errors,
        };
    }

    const shipping = await db.shippingDetails.create({
        data: result.data,
    });

    return {
        success: true,
        shippingId: shipping.id,
    };
}