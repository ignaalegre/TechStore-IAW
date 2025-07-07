'use server';

import { db } from '@/lib/db';
import bcrypt from 'bcrypt';
import { registerSchema } from '@/lib/validators/registerSchema';

export async function registerClient(formData: FormData) {
    const rawData = {
        email: formData.get('email'),
        password: formData.get('password'),
        name: formData.get('name'),
        surname: formData.get('surname'),
    };

    const parsed = registerSchema.safeParse(rawData);

    if (!parsed.success) {
        return {
            error: 'Datos inválidos',
            details: parsed.error.flatten().fieldErrors,
        };
    }

    const { email, password, name, surname } = parsed.data;

    const userExists = await db.user.findUnique({ where: { email } });
    if (userExists) {
        return { error: 'Email ya registrado' };
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.user.create({
        data: {
            email,
            password: hashedPassword,
            name,
            surname,
            role: 'CLIENT',
            cart: {
                create: {},
            },
        },
        include: {
            cart: true,
        },
    });

    return { success: true };
}
