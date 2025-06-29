"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

import { Product } from "@/lib/products";
import { products as productsMock } from "@/lib/products";
import { useRouter } from "next/navigation";
import ShippingCalculator from "@/components/cartPage/ShippingCalculator";

export default function CartPage() {
  const router = useRouter();
  const [products, setProducts] = useState<Product[]>([]);
  const [cartQuantities, setCartQuantities] = useState<Map<number, number>>(
    new Map()
  ); // productId -> quantity
  const [shippingMethod, setShippingMethod] = useState<string>("pickup"); // default to pickup
  const [loading, setLoading] = useState(true);
  const [shippingCost, setShippingCost] = useState<number | null>(0);

  // Load products on component mount
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = productsMock;
        setProducts(fetchedProducts);

        const defaultCart = new Map<number, number>();
        defaultCart.set(1, 2);
        defaultCart.set(2, 1);
        setCartQuantities(defaultCart);
      } catch (error) {
        console.error("Error al cargar los productos:", error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const getProductQuantity = (productId: number): number => {
    return cartQuantities.get(productId) || 0;
  };

  const updateQuantity = (productId: number, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(productId);
      return;
    }

    setCartQuantities((prev) => {
      const newCart = new Map(prev);
      newCart.set(productId, newQuantity);
      return newCart;
    });
  };

  const removeItem = (productId: number) => {
    setCartQuantities((prev) => {
      const newCart = new Map(prev);
      newCart.delete(productId);
      return newCart;
    });
  };

  const getProductTotal = (product: Product): number => {
    const quantity = getProductQuantity(product.id);
    return product.price * quantity;
  };

  const getSubtotal = (): number => {
    return products.reduce((total, product) => {
      return total + getProductTotal(product);
    }, 0);
  };

  const formatPrice = (price: number): string => {
    return `$${price.toFixed(2)}`;
  };

  const getTotalItems = (): number => {
    let total = 0;
    cartQuantities.forEach((quantity) => {
      total += quantity;
    });
    return total;
  };

  const getTotal = (): number => {
    return getSubtotal() + (shippingCost || 0);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando carrito...</p>
        </div>
      </div>
    );
  }

  if (cartQuantities.size === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-16">
          <ShoppingCart className="mx-auto h-24 w-24 text-gray-400 mb-4" />
          <h2 className="text-2xl font-light font-mono text-muted-foreground  mb-2">
            Tu carrito esta vacío
          </h2>
          <p className="text-muted-foreground mb-8">
            Añade algunos productos para comenzar!
          </p>
          <Button onClick={() => router.push("/products")}>
            Continuar comprando!
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <h1 className="text-3xl font-light font-mono text-muted-foreground mb-8 text-center">
        Carrito
      </h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4 ">
          {products.map((product) => {
            const quantity = getProductQuantity(product.id);
            return (
              <Card key={product.id} className="bg-accent">
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    {/* Product Image */}
                    <div className="flex-shrink-0">
                      <Image
                        src={product.image[0] || "/placeholder.svg"}
                        alt={product.name}
                        width={120}
                        height={120}
                        className="rounded-lg object-cover w-[120px] h-[120px]"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="font-light font-mono text-muted-foreground text-lg">
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {product.manufacturer} - {product.model}
                          </p>
                          <p className="text-sm text-gray-500 mt-1">
                            {product.description}
                          </p>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeItem(product.id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>

                      {/* Price and Discount */}
                      <div className="flex items-center gap-2 mb-4">
                        {product.discount ? (
                          <>
                            <span className="text-lg font-semibold">
                              {formatPrice(product.price)}
                            </span>
                            <span className="text-sm text-gray-500 line-through">
                              {formatPrice(
                                product.price * (1 + product.discount / 100)
                              )}
                            </span>
                            <Badge variant="destructive" className="text-xs">
                              {product.discount}% OFF
                            </Badge>
                          </>
                        ) : (
                          <span className="text-lg font-semibold">
                            {formatPrice(product.price)}
                          </span>
                        )}
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Label className="text-sm">Cantidad:</Label>
                          <div className="flex items-center gap-1">
                            {quantity > 1 && (
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() =>
                                  updateQuantity(product.id, quantity - 1)
                                }
                              >
                                <Minus className="h-3 w-3" />
                              </Button>
                            )}
                            <Input
                              type="number"
                              min="1"
                              value={quantity}
                              onChange={(e) => {
                                const value =
                                  Number.parseInt(e.target.value) || 1;
                                updateQuantity(product.id, value);
                              }}
                              className="w-16 text-center"
                            />
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() =>
                                updateQuantity(product.id, quantity + 1)
                              }
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>

                        <div className="text-right">
                          <p className="font-semibold">
                            {formatPrice(getProductTotal(product))}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Resumen de Orden</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Subtotal */}
              <div className="flex justify-between">
                <span>Subtotal ({getTotalItems()} items)</span>
                <span>{formatPrice(getSubtotal())}</span>
              </div>

              <Separator />

              {/* Shipping */}
              <ShippingCalculator
                shippingMethod={shippingMethod}
                setShippingMethod={setShippingMethod}
                shippingCost={shippingCost}
                setShippingCost={setShippingCost}
                getSubtotal={getSubtotal}
              />

              <Separator />

              {/* Total */}
              <div className="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{formatPrice(getTotal())}</span>
              </div>

              {getSubtotal() > 99999 && shippingMethod !== "pickup" && (
                <div className="text-sm text-green-600 text-center bg-green-50 p-2 rounded">
                  🎉 El Envio por tu compra es gratis!
                </div>
              )}

              {shippingMethod === "pickup" && (
                <div className="text-sm text-blue-600 text-center bg-blue-50 p-2 rounded">
                  📍 Listo para retirar en cualquiera de nuestros locales!
                </div>
              )}
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
              <Button className="w-full" size="lg">
                Proceder al Pago
              </Button>
              <Button
                onClick={() => router.push("/products")}
                variant="outline"
                className="w-full bg-transparent"
              >
                Seguir Comprando
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
