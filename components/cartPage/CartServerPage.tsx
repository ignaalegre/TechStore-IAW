"use client"

import Image from "next/image";
import Link from "next/link";
import { CartItemControls } from "./CartItemControls";
import { Cart, CartItem, Product } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { CldImage } from "next-cloudinary";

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
      <div className="text-center py-20 text-muted-foreground">
        <h2 className="text-2xl font-semibold mb-4">Tu carrito está vacío 🛒</h2>
        <Link href="/products">
          <Button variant="outline">Explorar productos</Button>
        </Link>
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
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-10 max-w-7xl">
      <h1 className="text-3xl sm:text-4xl font-bold text-center text-gray-800 dark:text-gray-100 mb-10">
        Carrito de Compras
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lista de productos */}
        <div className="lg:col-span-2 space-y-6">
          {cart.items.map((item) => (
            <div
              key={item.productId}
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm bg-white dark:bg-gray-800"
            >
              <CldImage
                src={item.product.image}
                width={80}
                height={80}
                alt={item.product.name}
                className="rounded-md object-cover"
              />

              <div className="flex-grow space-y-1">
                <h2 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100">
                  {item.product.name}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2">
                  {item.product.description}
                </p>
              </div>

              <div className="flex items-center justify-between sm:flex-col sm:items-end gap-4 sm:gap-2 min-w-[120px]">
                <CartItemControls
                  productId={item.productId}
                  quantity={item.quantity}
                />
                <span className="text-base font-bold text-gray-700 dark:text-gray-100">
                  {formatPrice(item.product.price * item.quantity)}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Resumen de compra */}
        <div className="p-6 border border-gray-200 dark:border-gray-700 rounded-xl bg-gray-50 dark:bg-gray-900 shadow-sm space-y-6 h-fit sticky top-24">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
            Resumen
          </h2>

          <div className="space-y-2 text-gray-700 dark:text-gray-300 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            {/* Total */}
            <div className="flex justify-between text-base font-bold mt-2 text-gray-900 dark:text-white">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
          </div>

          <Link href="/shipping">
            <Button className="w-full text-base py-2 rounded-md">
              Ingresar datos de envío
            </Button>
          </Link>

          <Link href="/products">
            <Button
              variant="outline"
              className="w-full text-base py-2 rounded-md"
            >
              Seguir comprando
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

