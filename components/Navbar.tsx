'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
    const { cart } = useCart();

    return (
        <nav className="w-full bg-white border-b shadow p-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold">
                TechStore
            </Link>

            <div className="flex gap-6 items-center">
                <Link href="/products" className="hover:underline">Productos</Link>
                <Link href="/cart" className="hover:underline">
                    Carrito ({cart.length})
                </Link>
            </div>
        </nav>
    );
}