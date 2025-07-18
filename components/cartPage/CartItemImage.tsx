"use client"

import { CartItem, Product } from "@prisma/client";
import { CldImage } from "next-cloudinary";

type FullCartItem = CartItem & {
    product: Product;
};

export default function CartItemImage({ item }: { item: FullCartItem }) {
    return (
        <CldImage
            src={item.product.image}
            width={96}
            height={96}
            alt={item.product.name}
            className="w-full h-full object-cover"
        />
    )
}