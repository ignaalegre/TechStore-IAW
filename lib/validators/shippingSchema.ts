import { z } from 'zod';

export const ShippingSchema = z.object({
    address: z.string().min(5, 'La dirección es muy corta'),
    phone: z.number().int().positive().min(6, 'Número inválido'),
    city: z.string().min(2),
    postalCode: z.string().min(4),
    provincia: z.string().min(2),
    shippingMethod: z.string().min(3),
    shippingFee: z.number().min(0),
});