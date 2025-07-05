// CartServerPage.tsx
import Image from "next/image";
import Link from "next/link";
import { CartItemControls } from "./CartItemControls";
import { Cart, CartItem, Product } from "@prisma/client";
import { Button } from "@/components/ui/button";

type FullCartItem = CartItem & {
  product: Product;
};

type FullCart = Cart & {
  items: FullCartItem[];
};

type CartServerPageProps = {
  cart: FullCart;
};

export default function CartServerPage({ cart }: CartServerPageProps) {
  if (cart.items.length === 0) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        Tu carrito está vacío.
        <div className="mt-4">
          <Link href="/products">
            <Button variant="outline">Seguir comprando</Button>
          </Link>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number): string => {
    return `$${price.toFixed(2)}`;
  };

  const subtotal = cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );

  return (
    <div className="container mx-auto py-8 max-w-7xl">
      <h1 className="text-3xl text-muted-foreground text-center font-light font-mono mb-6">
        Carrito
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items del carrito */}
        <div className="lg:col-span-2 space-y-4">
          {cart.items.map((item) => (
            <div
              key={item.productId}
              className="p-4 border rounded flex items-center gap-4"
            >
              <Image
                src={item.product.image}
                width={80}
                height={80}
                alt={item.product.name}
              />
              <div className="flex-grow">
                <h2 className="text-lg">{item.product.name}</h2>
                <p className="text-sm text-muted-foreground">
                  {item.product.description}
                </p>
              </div>
              <CartItemControls
                productId={item.productId}
                quantity={item.quantity}
              />
              <span className="text-lg font-bold">
                {formatPrice(item.product.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>

        {/* Resumen de la orden */}
        <div className="p-6 border rounded space-y-4 h-fit">
          <h2 className="text-xl font-semibold">Resumen</h2>
          <p className="mb-2">Subtotal: {formatPrice(subtotal)}</p>
          <p className="mb-4 font-bold">Total: {formatPrice(subtotal)}</p>

          <Link href="/checkout">
            <Button className="w-full text-white">Proceder al pago</Button>
          </Link>

          <Link href="/products">
            <Button variant="outline" className="w-full">
              Seguir comprando
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

