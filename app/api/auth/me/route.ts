import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';

export async function GET(req: Request) {
    try {
        const cookie = req.headers.get('cookie') || '';
        const tokenCookie = cookie
            .split('; ')
            .find(c => c.startsWith('token='));

        if (!tokenCookie) return NextResponse.json({ user: null });

        const token = tokenCookie.split('=')[1];
        const user = verifyToken(token) as { id: number; email: string };

        return NextResponse.json({ user });
    } catch {
        return NextResponse.json({ user: null });
    }
}