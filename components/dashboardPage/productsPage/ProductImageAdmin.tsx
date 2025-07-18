"use client"

import { Product } from "@prisma/client";
import { CldImage } from "next-cloudinary";

export default function ProductImageAdmin({ product }: { product: Product }) {
    return (
        <CldImage
            src={product.image || "/placeholder.svg"}
            alt={product.name}
            width={60}
            height={60}
            className={`rounded-md object-cover transition-all ${!product.inStock ? "grayscale opacity-50" : ""
                }`}
        />
    )
}