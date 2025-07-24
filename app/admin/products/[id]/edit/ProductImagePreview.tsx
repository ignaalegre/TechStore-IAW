"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Product } from "@prisma/client";
import { CldImage } from "next-cloudinary";

export function ProductImagePreview({ product }: { product: Product }) {
    if (!product.image) return null;

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle className="text-base text-muted-foreground">
                    Imagen actual del producto
                </CardTitle>
            </CardHeader>
            <CardContent>
                <CldImage
                    src={product.image}
                    alt={`Imagen de ${product.name}`}
                    width={600}
                    height={400}
                    className="w-full h-auto rounded-md shadow object-contain"
                />
            </CardContent>
        </Card>
    );
}