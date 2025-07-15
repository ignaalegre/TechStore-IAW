"use client"

import { InfoIcon, ShoppingCart } from "lucide-react";
import { Button } from "../ui/button";
import { Product } from "@prisma/client";
import { addToCart } from "@/app/actions/cart/addToCart";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function ProductCardButtons({ product }: { product: Product }) {
    const router = useRouter();

    const handleProductClick = () => {
        router.push(`/products/${product.id}`);
    };

    const handleAddToCart = async () => {
        const result = await addToCart(product.id);

        if ("error" in result) {
            // Manejo básico de error, podés usar un toast
            alert(result.error);
        } else {
            // Éxito: podrías mostrar un toast, badge, etc.
            toast.success("Producto agregado con éxito");
        }
    };
    return (
        <>
            <Button
                className="flex items-center justify-center font-mono rounded-md bg-green-700 hover:bg-green-600 px-5 py-2.5 text-center text-sm font-medium text-white w-full hover:scale-105 transition-transform duration-300"
                onClick={handleAddToCart}
            >
                <ShoppingCart className="mr-2 h-5 w-5" />
                Agregar al carrito
            </Button>
            <Button
                className="flex items-center mt-2 justify-center font-mono rounded-md bg-slate-900 dark:bg-slate-700 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-slate-700 dark:hover:bg-slate-600 w-full hover:scale-105 transition-transform duration-300"
                onClick={handleProductClick}
            >
                <InfoIcon className="mr-2 h-5 w-5" />
                Más detalles
            </Button>
        </>
    )
}