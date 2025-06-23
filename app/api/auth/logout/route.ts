import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function POST() {
    // Borramos la cookie del token
    (await
        // Borramos la cookie del token
        cookies()).set('token', '', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            maxAge: 0,
            path: '/',
        });

    return NextResponse.json({ success: true, message: 'Sesión cerrada' });
}