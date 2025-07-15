"use client"

import { Product } from "@prisma/client";
import { CldImage } from "next-cloudinary";

export default function ProductPageImage({ product }: { product: Product }) {
    return (
        <CldImage
            src={product.image || "/placeholder.svg"}
            alt={`${product.name} - Image`}
            fill
            className={`object-cover rounded-lg transition-all duration-300 ${!product.inStock ? "grayscale opacity-50" : ""
                }`}
        />
    )
}