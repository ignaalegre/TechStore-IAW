'use client';
import { createOrderAndPreference } from '@/app/actions/checkout/createOrderAndPreference';
import { Cart, CartItem, Product } from '@prisma/client';
import { useRouter } from 'next/navigation';

type FullCartItem = CartItem & {
  product: Product;
};

type FullCart = Cart & {
  items: FullCartItem[];
};

type CheckoutButtonProps = {
  cart: FullCart;
  shippingId: number;
};

export function CheckoutButton({ cart, shippingId }: CheckoutButtonProps) {
  const router = useRouter();

  async function handleCheckout() {
    try {

      const result = await createOrderAndPreference(
        cart.items.map((item) => ({
          id: item.productId,
          title: item.product.name,
          unit_price: item.product.price,
          quantity: item.quantity,
        })),
        shippingId
      );

      if ('error' in result) {
        alert(result.error);
        return;
      }

      window.location.href = result.init_point;

    } catch (error) {
      alert('Error al iniciar el checkout');
      console.error(error);
    }
  }

  return (
    <button
      onClick={handleCheckout}
      className="mt-4 px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
    >
      Pagar con Mercado Pago
    </button>
  );
}
