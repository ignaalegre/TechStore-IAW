// lib/validators/productSchema.ts
import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1, 'El nombre es obligatorio'),
  manufacturer: z.string().min(1, 'El fabricante es obligatorio'),
  model: z.string().min(1, 'El modelo es obligatorio'),
  description: z.string().min(1, 'La descripción es obligatoria'),
  price: z.coerce.number().positive('El precio debe ser un número positivo'),
  image: z.string().url('La imagen debe ser una URL válida'),
  categoryId: z.coerce.number().int().positive('La categoría es obligatoria'),
});
