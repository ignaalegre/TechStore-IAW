"use client"

import { Product } from "@prisma/client";
import { CldImage } from "next-cloudinary";

export default function ProductCardImage({ product }: { product: Product }) {
    return (
        <CldImage
            src={product.image}
            alt={product.name}
            fill
            className="object-cover hover:scale-105 transition-transform "
        />
    )
}