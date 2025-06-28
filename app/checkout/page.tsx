'use client';

import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { createOrderAndPreference } from '@/app/actions/createOrderAndPreference';
import { useSession } from 'next-auth/react';
export default function CheckoutPage() {
    const { data: session } = useSession();
    const { cart } = useCart();
    const router = useRouter();

    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const handleCheckout = async () => {
        try {
            const result = await createOrderAndPreference(session!!.user.id, cart.map(item => ({
                id: Number(item.id),
                title: item.name,
                unit_price: item.price,
                quantity: item.quantity
            })));

            if ('error' in result) {
                alert(result.error);
                return;
            }

            window.location.href = result.init_point;
        } catch (err) {
            console.error('Error al iniciar el checkout:', err);
            alert('Ocurrió un error al iniciar el checkout.');
        }
    };

    useEffect(() => {
        if (cart.length === 0) {
            router.replace('/cart');
        }
    }, [cart, router]);

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Confirmación de Compra</h1>

            <ul className="space-y-4">
                {cart.map((item) => (
                    <li key={item.id} className="flex justify-between border-b pb-2">
                        <div>
                            <p className="font-medium">{item.name}</p>
                            <p className="text-sm text-gray-600">
                                ${item.price.toFixed(2)} x {item.quantity}
                            </p>
                        </div>
                        <p className="font-semibold">
                            ${(item.price * item.quantity).toFixed(2)}
                        </p>
                    </li>
                ))}
            </ul>

            <div className="mt-6 text-right">
                <h2 className="text-xl font-bold">Total: ${total.toFixed(2)}</h2>
                <button
                    onClick={handleCheckout}
                    className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
                >
                    Pagar con Mercado Pago
                </button>
            </div>
        </div>
    );
}
