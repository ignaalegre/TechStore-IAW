import { cookies } from 'next/headers';
import { verifyToken } from './auth';

export async function getUserFromCookie() {
    const cookieStore = cookies();
    const token = (await cookieStore).get('token')?.value;

    if (!token) return null;

    try {
        const user = verifyToken(token) as { id: number; email: string };
        return user;
    } catch {
        return null;
    }
}