// app/cart/page.tsx
import { getCart } from "@/app/actions/cart/getCart";
import Link from "next/link";
import { ArrowLeft, Package, ShoppingCart, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";
import type { Cart, CartItem, Product } from "@prisma/client";
import CartItemComp from "@/components/cartPage/CartItemComp";
import { CartSummaryClient } from "@/components/cartPage/CartSummaryClient";


export const metadata = {
  title: "TechStore - Carrito",
  description: "Carrito de compras"
}

type FullCartItem = CartItem & {
  product: Product;
};

type FullCart = Cart & {
  items: FullCartItem[];
};

type CartServerPageProps = {
  cart: FullCart;
};

export default async function CartPage() {
  const result = await getCart();

  if ("error" in result) {
    return <div className="p-8 text-center text-red-500">{result.error}</div>;
  }

  const cart = result.data;

  if (cart.items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center py-20">
        <div className="bg-gray-50 dark:bg-gray-800 rounded-full p-6 mb-6">
          <ShoppingCart className="h-16 w-16 text-gray-400" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
          Tu carrito está vacío
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-8 max-w-md">
          Parece que no has agregado ningún producto a tu carrito. ¡Explora
          nuestra colección y encontrá algo que te guste!
        </p>
        <Link href="/search">
          <Button size="lg" className="gap-2">
            <Package className="h-4 w-4" />
            Explorar productos
          </Button>
        </Link>
      </div>
    );
  }

  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const subtotal = cart.items.reduce(
    (total, item) => total + item.product.price * item.quantity,
    0
  );
  const totalItems = cart.items.reduce((total, item) => total + item.quantity, 0);
  const isFreeShippingEligible = subtotal >= PRECIO_ENVIO_GRATIS;
  const amountNeededForFreeShipping = PRECIO_ENVIO_GRATIS - subtotal;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            Continuar comprando
          </Link>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100">
                Carrito de Compras
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {totalItems} {totalItems === 1 ? "artículo" : "artículos"} en tu
                carrito
              </p>
            </div>
            <Badge variant="secondary" className="text-sm">
              {totalItems} items
            </Badge>
          </div>
        </div>

        {/* Envío gratuito */}
        {isFreeShippingEligible ? (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <div className="flex items-center gap-2 text-green-800 dark:text-green-300">
              <Truck className="h-5 w-5" />
              <span className="font-semibold">¡Tu compra llega gratis!</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Envío gratuito para compras superiores a $500.000
            </p>
          </div>
        ) : (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-center gap-2 text-blue-800 dark:text-blue-200">
              <Truck className="h-5 w-5" />
              <span className="font-semibold">
                Envío gratis en pedidos de {formatPrice(PRECIO_ENVIO_GRATIS)} o más
              </span>
            </div>
            <p className="text-sm text-blue-600 dark:text-blue-300 mt-1">
              Agregá {formatPrice(amountNeededForFreeShipping)} más para obtener envío gratuito
            </p>
          </div>
        )}

        {/* Layout general */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lista de productos */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  Productos en tu carrito
                </h2>
              </div>
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {cart.items.map((item) => (
                  <CartItemComp key={item.id} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* Resumen del pedido (componente cliente) */}
          <div className="lg:col-span-1">
            <CartSummaryClient subtotal={subtotal} totalItems={totalItems} />
          </div>
        </div>
      </div>
    </div>
  );
}

