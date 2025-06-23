'use client';

import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
    const { cart, removeFromCart } = useCart();

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cart.length === 0) {
        return (
            <div className="p-8 text-center">
                <h1 className="text-2xl font-bold mb-4">Your Cart is Empty</h1>
                <Link href="/products" className="text-blue-600 underline">
                    Go shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

            <div className="space-y-6">
                {cart.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-center justify-between border-b pb-4"
                    >
                        <div>
                            <h2 className="text-xl font-medium">{item.name}</h2>
                            <p className="text-gray-600">${item.price.toFixed(2)} x {item.quantity}</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <p className="text-lg font-semibold">
                                ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-red-500 hover:underline"
                            >
                                Remove
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 text-right">
                <h2 className="text-2xl font-bold">Total: ${total.toFixed(2)}</h2>
                <Link href="/checkout">
                    <button className="mt-4 px-6 py-2 bg-black text-white rounded hover:bg-gray-800">
                        Checkout
                    </button>
                </Link>
            </div>
        </div>
    );
}