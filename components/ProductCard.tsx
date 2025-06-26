import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

export function ProductCard() {
  return (
    <div
      className="w-[260px] max-w-sm mx-auto rounded-4xl border hover:scale-103 transition-color duration-300
    p-4 bg-gradient-to-b from-gray-100 to-gray-200
hover:from-gray-200 hover:to-gray-300
dark:from-gray-900 dark:to-gray-950
dark:hover:from-gray-800 dark:hover:to-gray-900 "
    >
      <div className="relative mx-3 mt-3 h-60 overflow:hidden rounded-xl">
        <Image
          fill
          className="object-cover w-full"
          src="/HomePageImages/ryzen-7.png"
          alt="product image"
        />
        <div className="absolute inset-0 bg-black/20" />
      </div>

      <div className="mt-4 px-5 pb-5 flex flex-col items-center">
        <h5 className="text-xl font-light tracking-tight dark:text-white font-mono">
          Procesador AMD Ryzen 7 5800X
        </h5>
        <div className="mt-2 mb-5 flex items-center justify-between">
          <p>
            <span className="text-3xl font-extrabold font-mono text-black dark:text-white">
              $199
            </span>
          </p>
        </div>
        <Button
          className="flex items-center rounded-lg bg-gray-400 dark:bg-gray-800 px-5 py-2.5 text-center text-sm font-medium
					 text-white hover:bg-gray-800 dark:hover:bg-gray-400 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-800"
        >
          <ShoppingCart size={22} className="mr-2" />
          Agregar al carrito.
        </Button>
      </div>
    </div>
  );
}
