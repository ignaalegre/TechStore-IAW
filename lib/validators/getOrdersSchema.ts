import { z } from 'zod';

export const getOrdersSchema = z.object({
    status: z.enum(['CREATED', 'SUCCESS', 'PENDING', 'FAILED']).optional(),
    startDate: z.string().datetime().optional(),
    endDate: z.string().datetime().optional(),
    minTotal: z.number().optional(),
    maxTotal: z.number().optional(),
    productName: z.string().optional(),
    userEmail: z.string().email().optional(),
    sortBy: z.enum(['orderDate', 'totalPrice', 'createdAt']).optional(),
    sortOrder: z.enum(['asc', 'desc']).optional(),
    page: z.number().min(1).default(1),
    pageSize: z.number().min(1).max(100).default(10),
});