import Link from 'next/link';
import { getUserFromCookie } from '@/lib/getUserFromCookie';
import { cookies } from 'next/headers';
import { CartClientPart } from './CartClientPart';
import LogoutButton from './Logout';

export default async function Navbar() {
    const user = await getUserFromCookie();

    return (
        <nav className="w-full bg-white border-b shadow p-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold">
                TechStore
            </Link>

            <div className="flex gap-6 items-center">
                <Link href="/products" className="hover:underline">Productos</Link>
                <CartClientPart />
            </div>

            <div className="flex items-center gap-4">
                {user ? (
                    <>
                        <span className="text-gray-700">Hola, {user.email}</span>
                        <LogoutButton/>
                    </>
                ) : (
                    <Link href="/login" className="text-blue-600 hover:underline">
                        Iniciar sesión
                    </Link>
                )}
            </div>
        </nav>
    );
}

