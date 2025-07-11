"use client";

import { useState } from "react";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import type { Product } from "@prisma/client";
import { addToCart } from "@/app/actions/cart/addToCart";
import { CldImage } from "next-cloudinary";
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";
import Link from "next/link";
import ShippingCost from "./ShippingCost";

type Props = {
  product: Product & {
    category: {
      slug: string;
      name: string;
    };
  };
};

export default function ProductPage({ product }: Props) {
  const [quantity, setQuantity] = useState(1);
  const [shippingCost, setShippingCost] = useState<number>(0);
  const [postalCode, setPostalCode] = useState<string>("");
  const [provinceCode, setProvinceCode] = useState<string>("");

  const handleQuantityChange = (change: number) => {
    if (!product.inStock) return; // No se puede cambiar la cantidad si no hay stock

    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (!product.inStock) return; // No se puede agregar al carrito si no hay stock

    const result = await addToCart(product.id, quantity);
    if ("error" in result) {
      // Manejo básico de error, podés usar un toast
      alert(result.error);
    } else {
      // Éxito: podrías mostrar un toast, badge, etc.
      console.log("Producto agregado con éxito");
    }
  };

  if (!product) {
    return <p>Error al cargar el producto.</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Image Carousel Section */}
        <div className="relative">
          <Carousel className="w-full max-w-2xl mx-auto p-8">
            <CarouselContent>
              {product && (
                <CarouselItem>
                  <div className="relative">
                    <Card>
                      <CardContent className="p-0">
                        <div className="relative aspect-square">
                          <CldImage
                            src={product.image || "/placeholder.svg"}
                            alt={`${product.name} - Image`}
                            fill
                            className={`object-cover rounded-lg transition-all duration-300 ${
                              !product.inStock ? "grayscale opacity-50" : ""
                            }`}
                          />
                          {!product.inStock && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-lg">
                              <span className="text-white text-xl  bg-red-600 px-4 py-2 rounded-lg">
                                No disponible
                              </span>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              )}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>

        <div
          className={`space-y-6 bg-accent p-8 border-gray-400 rounded-xl max-w-7xl transition-all duration-300 ${
            !product.inStock ? "opacity-60" : ""
          }`}
        >
          <div className="pr-16 pl-16 pt-8">
            <div>
              <h1 className="text-3xl text-muted-foreground font-mono font-light text-center mb-2">
                {product.name}
              </h1>
              {!product.inStock && (
                <div className="text-center mb-4">
                  <span className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">
                    Sin stock
                  </span>
                </div>
              )}
              <div>
                <p className="text-gray-600 dark:text-gray-200 leading-relaxed mb-4 mt-4">
                  {product.description}
                </p>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`text-3xl font-extrabold transition-colors duration-300 ${
                    !product.inStock
                      ? "text-gray-400 dark:text-gray-500"
                      : "text-gray-900 dark:text-white"
                  }`}
                >
                  ${product.price.toFixed(2)}
                </span>
              </div>
            </div>

            <div>
              <Label
                htmlFor="quantity"
                className={`text-sm font-medium mb-2 block transition-colors duration-300 ${
                  !product.inStock ? "text-gray-400" : ""
                }`}
              >
                Cantidad
              </Label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1 || !product.inStock}
                  className={!product.inStock ? "cursor-not-allowed" : ""}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span
                  className={`w-12 text-center font-medium transition-colors duration-300 ${
                    !product.inStock ? "text-gray-400" : ""
                  }`}
                >
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(1)}
                  disabled={!product.inStock}
                  className={!product.inStock ? "cursor-not-allowed" : ""}
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {product.inStock && (
              <>
                {product.price * quantity < PRECIO_ENVIO_GRATIS ? (
                  <ShippingCost
                    onShippingChange={setShippingCost}
                    onPostalCodeChange={setPostalCode}
                    onProvinciaChange={setProvinceCode}
                  />
                ) : (
                  <div className="mt-4 mb-2 text-green-600 font-sans font-medium underline">
                    Envío gratis en tu compra
                  </div>
                )}
              </>
            )}

            <Card
              className={`mt-2 transition-all duration-300 ${
                !product.inStock ? "opacity-50" : ""
              }`}
            >
              <CardContent className="p-4">
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Subtotal ({quantity} items):</span>
                    <span>${(product.price * quantity).toFixed(2)}</span>
                  </div>
                  <div className="border-t pt-2 flex justify-between font-bold text-lg">
                    <span>Total:</span>
                    <span>${product.price * quantity}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Add to Cart Button */}
            <Button
              size="lg"
              className="w-full mt-8"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              {product.inStock ? "Agregar al carrito" : "Sin stock"}
            </Button>
          </div>
        </div>
      </div>

      <div
        className={`mt-12 max-w-6xl mx-auto px-4 transition-all duration-300 ${
          !product.inStock ? "opacity-60" : ""
        }`}
      >
        <div className="mt-6 space-y-4">
          <h3 className="text-lg font-light text-muted-foreground font-mono">
            Detalles Adicionales
          </h3>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 gap-2">
            <li>Fabricante: {product.manufacturer}</li>
            <li>Modelo: {product.model}</li>
            <li>
              Categoría:{" "}
              <Link
                href={`/category?c=${product.category.slug}`}
                className="text-blue-600 hover:underline"
              >
                {product.category.name}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
