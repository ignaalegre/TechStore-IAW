"use client";

import Link from "next/link";
import { CartItemControls } from "./CartItemControls";
import type { Cart, CartItem, Product } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { CldImage } from "next-cloudinary";
import ShippingCost from "../productPage/ShippingCost";
import { ShoppingCart, ArrowLeft, Package, Truck } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import React from "react";
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";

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
  const [shippingCost, setShippingCost] = React.useState<number>(0);
  const [postalCode, setPostalCode] = React.useState<string>("");
  const [provinceCode, setProvinceCode] = React.useState<string>("");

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
          nuestra colección y encuentra algo que te guste!
        </p>
        <Link href="/products">
          <Button size="lg" className="gap-2">
            <Package className="h-4 w-4" />
            Explorar productos
          </Button>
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

  const totalItems = cart.items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Check if eligible for free shipping
  const isFreeShippingEligible = subtotal >= PRECIO_ENVIO_GRATIS;
  const finalShippingCost = isFreeShippingEligible ? 0 : shippingCost;
  const total = subtotal + finalShippingCost;

  // Calculate how much more needed for free shipping
  const amountNeededForFreeShipping = PRECIO_ENVIO_GRATIS - subtotal;

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/products"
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

        {/* Free Shipping Banner */}
        {isFreeShippingEligible ? (
          <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
            <div className="flex items-center gap-2 text-green-800 dark:text-green-300">
              <Truck className="h-5 w-5" />
              <span className="font-semibold">Tu compra llega gratis!!</span>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              Envio gratuito para compras superiores a $500.000
            </p>
          </div>
        ) : (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-center gap-2 text-blue-800 dark:text-blue-200">
              <Truck className="h-5 w-5" />
              <span className="font-semibold">
                Envío gratis en pedidos de {formatPrice(PRECIO_ENVIO_GRATIS)} o
                más
              </span>
            </div>
            <p className="text-sm text-blue-600 dark:text-blue-300 mt-1">
              Agrega {formatPrice(amountNeededForFreeShipping)} más para obtener
              envío gratuito
            </p>
          </div>
        )}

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
                {cart.items.map((item, index) => (
                  <div
                    key={item.productId}
                    className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row gap-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <div className="w-24 h-24 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                          <CldImage
                            src={item.product.image}
                            width={96}
                            height={96}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>

                      {/* Product Details */}
                      <div className="flex-grow min-w-0">
                        <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
                          <div className="flex-grow">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                              {item.product.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                              {item.product.description}
                            </p>
                            <div className="flex items-center gap-4">
                              <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                                {formatPrice(item.product.price)}
                              </span>
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                por unidad
                              </span>
                            </div>
                          </div>

                          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4 sm:gap-3">
                            <CartItemControls
                              productId={item.productId}
                              quantity={item.quantity}
                            />
                            <div className="text-right">
                              <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                                {formatPrice(
                                  item.product.price * item.quantity
                                )}
                              </div>
                              <div className="text-xs text-gray-500 dark:text-gray-400">
                                Total
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Resumen de compra */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                Resumen del pedido
              </h2>

              <Separator className="mb-4" />

              <div className="space-y-4">
                {/* Subtotal */}
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 dark:text-gray-400">
                    Subtotal ({totalItems}{" "}
                    {totalItems === 1 ? "artículo" : "artículos"})
                  </span>
                  <span className="font-semibold text-gray-900 dark:text-gray-100">
                    {formatPrice(subtotal)}
                  </span>
                </div>

                {/* Shipping */}
                <div className="flex justify-between items-center">
                  {isFreeShippingEligible ? (
                    <>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-600 dark:text-gray-400">
                          Envío
                        </span>
                        <Badge
                          variant="secondary"
                          className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                        >
                          GRATIS
                        </Badge>
                      </div>
                      <span className="font-semibold text-green-600 dark:text-green-400">
                        {formatPrice(0)}
                      </span>
                    </>
                  ) : (
                    <ShippingCost
                      onShippingChange={setShippingCost}
                      onPostalCodeChange={setPostalCode}
                      onProvinciaChange={setProvinceCode}
                    />
                  )}
                </div>

                <Separator />

                {/* Total */}
                <div className="flex justify-between items-center text-lg font-bold">
                  <span className="text-gray-900 dark:text-gray-100">
                    Total
                  </span>
                  <span className="text-gray-900 dark:text-gray-100">
                    {formatPrice(total)}
                  </span>
                </div>

                <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
                  Impuestos incluidos. Envío calculado al finalizar la compra.
                </div>
              </div>

              <div className="space-y-3 mt-8">
                <Link
                  href={`/shipping?cp=${postalCode}&pr=${provinceCode}`}
                  className="block"
                >
                  <Button size="lg" className="w-full">
                    Proceder al pago
                  </Button>
                </Link>
                <Link href="/products" className="block">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full gap-2 bg-transparent"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    Seguir comprando
                  </Button>
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                  <Package className="h-4 w-4" />
                  <span>Envío seguro y protegido</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
