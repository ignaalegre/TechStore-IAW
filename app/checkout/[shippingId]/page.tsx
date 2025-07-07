import { getCart } from '@/app/actions/cart/getCart';
import { getShippingDetails } from '@/app/actions/shipping/getShippingDetails';
import { redirect } from 'next/navigation';
import { CheckoutButton } from './CheckoutButton';

type Props = {
    params: {
        shippingId: string;
    };
};

export default async function CheckoutPage({ params }: Props) {
    const cartResponse = await getCart();

    if ('error' in cartResponse) {
        redirect('/cart');
    }

    const cart = cartResponse.data;
    const total = cart.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
    );

    const shippingId = Number((await params).shippingId);

    if (!shippingId || isNaN(shippingId)) {
        redirect('/shipping'); // Si no hay shippingId, redirige al formulario
    }

    const shippingResponse = await getShippingDetails(shippingId);

    if ('error' in shippingResponse) {
        redirect('/shipping'); // Si es inválido, también redirigimos
    }

    const shipping = shippingResponse.data;
    const grandTotal = total + shipping.shippingFee;

    return (
        <div className="p-8 max-w-2xl mx-auto space-y-8">
            <h1 className="text-3xl font-bold">Confirmación de Compra</h1>

            {/* Resumen del Carrito */}
            <section>
                <h2 className="text-xl font-semibold mb-2">Productos</h2>
                <ul className="space-y-4">
                    {cart.items.map((item) => (
                        <li
                            key={item.productId}
                            className="flex justify-between border-b pb-2"
                        >
                            <div>
                                <p className="font-medium">{item.product.name}</p>
                                <p className="text-sm text-gray-600">
                                    ${item.product.price.toFixed(2)} x {item.quantity}
                                </p>
                            </div>
                            <p className="font-semibold">
                                ${(item.product.price * item.quantity).toFixed(2)}
                            </p>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Resumen del Envío */}
            <section>
                <h2 className="text-xl font-semibold mb-2">Envío</h2>
                <div className="text-sm text-gray-700 space-y-1">
                    <p>Dirección: {shipping.address}</p>
                    <p>Ciudad: {shipping.city}</p>
                    <p>Provincia: {shipping.provincia}</p>
                    <p>Teléfono: {shipping.phone}</p>
                    <p>Método: {shipping.shippingMethod}</p>
                    <p>Costo de Envío: ${shipping.shippingFee.toFixed(2)}</p>
                </div>
            </section>

            {/* Total */}
            <section className="text-right">
                <h2 className="text-xl font-bold">
                    Total: ${grandTotal.toFixed(2)}
                </h2>
                <CheckoutButton cart={cart} shippingId={shipping.id} />
            </section>
        </div>
    );
}
