import { z } from 'zod';

export const getShippingFeeSchema = z.object({
    cpOrigen: z.string(),
    cpDestino: z.string(),
    provinciaOrigen: z.string(),
    provinciaDestino: z.string(),
});