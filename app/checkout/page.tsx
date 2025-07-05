// CheckoutPage.tsx (Server Component)
import { getCart } from '@/app/actions/cart/getCart'; // tu server action para obtener carrito
import { redirect } from 'next/navigation';
import { CheckoutButton } from './CheckoutButton';

export default async function CheckoutPage() {
  const cartResponse = await getCart();

  if ('error' in cartResponse) {
    // Por ejemplo si no hay sesión o carrito vacío, redirigimos al carrito
    redirect('/cart');
  }

  const cart = cartResponse.data;
  const total = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Confirmación de Compra</h1>

      <ul className="space-y-4">
        {cart.items.map((item) => (
          <li key={item.productId} className="flex justify-between border-b pb-2">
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

      <div className="mt-6 text-right">
        <h2 className="text-xl font-bold">Total: ${total.toFixed(2)}</h2>
        <CheckoutButton cart={cart}></CheckoutButton>
      </div>
    </div>
  );
}

