"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Minus,
  Plus,
  SearchCheckIcon,
  ShoppingCart,
  Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Product } from "@/lib/products";
import { ComboBoxProvincias } from "@/components/ComboBoxProvincias";
import ShippingCost from "@/components/ShippingCost";
import { useCart } from '@/context/CartContext';

export default function ProductPage({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (
      newQuantity >= 1 &&
      typeof product.stock === "number" &&
      newQuantity <= product.stock
    ) {
      setQuantity(newQuantity);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Image Carousel Section */}
        <div className="relative">
          <Carousel className="w-full max-w-2xl mx-auto p-8">
            <CarouselContent>
              {product.image.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="relative">
                    <Card>
                      <CardContent className="p-0">
                        <div className="relative aspect-square">
                          <Image
                            src={image || "/placeholder.svg"}
                            alt={`${product.name} - Image ${index + 1}`}
                            fill
                            className="object-cover rounded-lg"
                          />
                          {/* Red Discount Ribbon */}
                          <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-md font-bold text-sm shadow-lg transform -rotate-3">
                            -{product.discount}%
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>

        {/* Product Details Section */}
        <div className="space-y-6 bg-accent p-8 border-gray-400 rounded-xl max-w-7xl">
          <div className="pr-16 pl-16 pt-8">
            <div>
              <h1 className="text-3xl  text-muted-foreground font-mono  font-light text-center mb-2">
                {product.name}
              </h1>

              <div>
                <p className="text-gray-600 dark:text-gray-200 leading-relaxed mb-4 mt-4">
                  {product.description}
                </p>
              </div>

              {/* Price Section */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-3xl font-extrabold text-gray-900 dark:text-white">
                  ${product.price.toFixed(2)}
                </span>
                {product.discount && (
                  <span className="text-xl text-gray-500 line-through">
                    ${(product.price * (1 + product.discount / 100)).toFixed(2)}
                  </span>
                )}

                {product.discount && (
                  <span className="bg-green-200 text-green-800 px-2 py-1 rounded text-sm font-medium ">
                    Ahorra $
                    {(
                      product.price * (1 + product.discount / 100) -
                      product.price
                    ).toFixed(2)}
                  </span>
                )}
              </div>

              {/* Stock Information */}
              <div className="flex items-center gap-2 mb-6">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">
                  {product.stock} productos en stock
                </span>
              </div>
            </div>

            {/* Quantity Selector */}
            <div>
              <Label
                htmlFor="quantity"
                className="text-sm font-medium mb-2 block"
              >
                Cantidad
              </Label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => handleQuantityChange(1)}
                  disabled={
                    typeof product.stock === "number"
                      ? quantity >= product.stock || quantity >= 100
                      : quantity >= 100
                  }
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Shipping Cost Calculator */}
            {product.price * quantity < 100 ? (
              <ShippingCost />
            ) : (
              <div className="mt-4 mb-2 text-green-600 font-sans font-medium underline">
                Envío gratis en tu compra
              </div>
            )}

            {/* Total Price */}
            <Card className="mt-2">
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
              disabled={product.stock === 0}
              onClick={() => addToCart(
                {
                  id: String(product.id),
                  name: product.name,
                  price: product.price,
                  quantity
                })}
            >
              <ShoppingCart className="mr-2 h-5 w-5" />
              Agregar al carrito
            </Button>
          </div>
        </div>
      </div>

      {/* Long Descrition and Details section */}
      <div className="mt-12 max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-light text-muted-foreground font-mono mb-4">
          Descripción del Producto
        </h2>
        <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {product.longDescription ||
            "No hay descripción larga disponible para este producto."}
        </p>

        {/* Additional Details */}
        <div className="mt-6 space-y-4">
          <h3 className="text-xl font-light text-muted-foreground font-mono">
            Detalles Adicionales
          </h3>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 gap-2">
            <li>Fabricante: {product.manufacturer}</li>
            <li>Modelo: {product.model}</li>
            <li>Categoría: {product.categoryId}</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
