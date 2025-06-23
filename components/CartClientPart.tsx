'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';

export function CartClientPart() {
    const { cart } = useCart();
    return (
        <Link href="/cart" className="hover:underline">
            Carrito ({cart.length})
        </Link>
    );
}