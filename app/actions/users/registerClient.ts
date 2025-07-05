'use server';

import { db } from '@/lib/db';
import bcrypt from 'bcrypt';

export async function registerClient(email: string, password: string) {
    if (!email || !password) throw new Error('Faltan datos');

    const userExists = await db.user.findUnique({ where: { email } });
    if (userExists) throw new Error('Email ya registrado');

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.user.create({
        data: {
            email,
            password: hashedPassword,
            role: 'CLIENT',
            cart: {
                create: {},
            },
        },
        include: {
            cart: true,
        },
    });
}