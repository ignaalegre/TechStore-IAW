

import { Truck } from "lucide-react";
import { Product } from "@prisma/client";
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";
import ProductCardButtons from "./productCard/ProductCardButtons";
import ProductCardImage from "./productCard/ProductCardImage";

export function ProductCard({ product }: { product: Product }) {


  return (
    <div className="relative m-4 flex h-[400px] min-w-[280px] bg-accent max-w-xs flex-col overflow-hidden rounded-xl border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700 hover:transform hover:scale-102 transition-transform duration-300">
      <div className="relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl">
        <ProductCardImage product={product} />
      </div>
      <div className="mt-4 px-5 pb-5">
        <h2 className="text-xl tracking-tight text-slate-900 dark:text-white font-light">
          {product.name}
        </h2>
        <div className="mt-6 mb-5 flex items-center justify-between">
          <p>
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              ${product.price}
            </span>
          </p>
          {product.price > PRECIO_ENVIO_GRATIS && (
            <div className="mt-2 flex items-center gap-1 rounded-md bg-green-100 px-2 py-1 text-xs font-semibold text-green-800 dark:bg-green-900 dark:text-green-200">
              <Truck className="h-4 w-4" />
              <span>Envío gratis</span>
            </div>
          )}
        </div>

        <ProductCardButtons product={product} />
      </div>
    </div>
  );
}
