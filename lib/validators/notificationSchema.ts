import { z } from 'zod';

export const notificationSchema = z.object({
  userId: z.coerce.number().int().positive('El userId es obligatorio'),
  message: z.string().min(1, 'El mensaje es obligatorio'),
  read: z.boolean().optional().default(false),
  orderId: z.number().int().positive(),
});

export type CreateNotificationInput = z.infer<typeof notificationSchema>;

export const notificationIdSchema = z.object({
  id: z.number().int().positive(),
});