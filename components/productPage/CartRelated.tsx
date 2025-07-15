"use client"

import { addToCart } from "@/app/actions/cart/addToCart";
import { Product } from "@prisma/client";
import { useState } from "react";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import { Minus, Plus, ShoppingCart } from "lucide-react";
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";
import ShippingCost from "./ShippingCost";
import { Card, CardContent } from "../ui/card";

export default function CartRelated({ product }: { product: Product }) {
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

    return (
        <>
            <div>
                <Label
                    htmlFor="quantity"
                    className={`text-sm font-medium mb-2 block transition-colors duration-300 ${!product.inStock ? "text-gray-400" : ""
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
                        aria-label="Disminuir cantidad"
                    >
                        <Minus className="h-4 w-4" />
                    </Button>
                    <span
                        className={`w-12 text-center font-medium transition-colors duration-300 ${!product.inStock ? "text-gray-400" : ""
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
                        aria-label="Incrementar cantidad"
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
                className={`mt-2 transition-all duration-300 ${!product.inStock ? "opacity-50" : ""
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
        </>
    );
}