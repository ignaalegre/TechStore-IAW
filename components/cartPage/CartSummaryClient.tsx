// components/cart/CartSummaryClient.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Package } from "lucide-react";
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";
import ShippingCost from "../productPage/ShippingCost";

export function CartSummaryClient({ subtotal, totalItems }: {
    subtotal: number;
    totalItems: number;
}) {
    const [shippingCost, setShippingCost] = useState(0);
    const [postalCode, setPostalCode] = useState("");
    const [provinceCode, setProvinceCode] = useState("");

    const isFreeShippingEligible = subtotal >= PRECIO_ENVIO_GRATIS;
    const finalShippingCost = isFreeShippingEligible ? 0 : shippingCost;
    const total = subtotal + finalShippingCost;

    const formatPrice = (price: number) => `$${price.toFixed(2)}`;

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6 sticky top-24">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">
                Resumen del pedido
            </h2>

            <Separator className="mb-4" />

            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-400">
                        Subtotal ({totalItems} {totalItems === 1 ? "artículo" : "artículos"})
                    </span>
                    <span className="font-semibold text-gray-900 dark:text-gray-100">
                        {formatPrice(subtotal)}
                    </span>
                </div>

                <div className="flex justify-between items-center">
                    {isFreeShippingEligible ? (
                        <>
                            <div className="flex items-center gap-2">
                                <span className="text-gray-600 dark:text-gray-400">Envío</span>
                                <Badge
                                    variant="secondary"
                                    className="text-xs bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                                >
                                    GRATIS
                                </Badge>
                            </div>
                            <span className="font-semibold text-green-700 dark:text-green-200">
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

                <div className="flex justify-between items-center text-lg font-bold">
                    <span className="text-gray-900 dark:text-gray-100">Total</span>
                    <span className="text-gray-900 dark:text-gray-100">{formatPrice(total)}</span>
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
                    <Button size="lg" className="w-full">Proceder al pago</Button>
                </Link>
                <Link href="/search" className="block">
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
    );
}
