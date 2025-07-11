"use client"
import { createOrderAndPreference } from '@/app/actions/checkout/createOrderAndPreference';
import { Button } from '@/components/ui/button';
import { Cart, CartItem, Product } from '@prisma/client';

type FullCartItem = CartItem & {
  product: Product;
};

type FullCart = Cart & {
  items: FullCartItem[];
};

type CheckoutButtonProps = {
  cart: FullCart;
};

export function CheckoutButton({ cart }: CheckoutButtonProps) {
  async function handleCheckout() {
    try {

      const result = await createOrderAndPreference(
        cart.items.map((item) => ({
          id: item.productId,
          title: item.product.name,
          unit_price: item.product.price,
          quantity: item.quantity,
        }))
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
    <Button
      onClick={handleCheckout}
    >
      Pagar con Mercado Pago
    </Button>
  );
}
