import Image from "next/image";
import { Button } from "@/components/ui/button";
import { InfoIcon, ShoppingCart, Truck } from "lucide-react";
import { Product } from "@/lib/products";
import { useRouter } from "next/navigation";

const PRECIO_ENVIO_GRATIS = 100;

export function ProductCard({ product }: { product: Product }) {
  const router = useRouter();
  const handleProductClick = () => {
    router.push(`/products/${product.id - 1}`);
  };
  return (
    <div className="relative m-4 flex h-[400px] min-w-[280px] bg-accent  max-w-xs flex-col overflow-hidden rounded-xl border border-gray-200  shadow-md dark:bg-gray-900 dark:border-gray-800 hover:transform hover:scale-102 transition-transform duration-300">
      <div className="relative mx-3 mt-3 flex h-60 overflow-hidden rounded-xl">
        <Image
          src={product.image[0]}
          alt={product.name}
          fill
          className="object-cover hover:scale-105 transition-transform "
        />
        {product.discount && (
          <span className="absolute top-0 left-0 m-2 rounded-full bg-red-600 px-2 text-center text-sm font-medium text-white">
            {product.discount}% OFF
          </span>
        )}
      </div>
      <div className="mt-4 px-5 pb-5">
        <h5 className="text-xl tracking-tight text-slate-900 dark:text-white font-light">
          {product.name}
        </h5>
        <div className="mt-6 mb-5 flex items-center justify-between">
          <p>
            <span className="text-3xl font-bold text-slate-900 dark:text-white">
              ${product.price}
            </span>
            {product.discount && (
              <span className="text-sm text-slate-500 line-through ml-2">
                $
                {Math.round(
                  product.price * (1 + (product.discount || 0) / 100)
                )}
              </span>
            )}
          </p>
          {product.price > PRECIO_ENVIO_GRATIS && (
            <div className="mt-2   flex  gap-1 text-sm font-medium text-green-600 dark:text-green-400">
              <Truck className="h-4 w-4" />
              <span>Envío gratis</span>
            </div>
          )}
        </div>

        <Button className="flex items-center justify-center font-mono rounded-md bg-green-600  hover:bg-green-500 px-5 py-2.5 text-center text-sm font-medium text-white w-full hover:scale-105 transition-transform duration-300">
          <ShoppingCart className="mr-2 h-5 w-5" />
          Agregar al carrito
        </Button>
        <Button
          className="flex items-center  mt-2 justify-center  font-mono rounded-md bg-slate-800 dark:bg-slate-600 px-5 py-2.5 text-center text-sm font-medium text-white hover:bg-slate-500  w-full hover:scale-105 transition-transform duration-300"
          onClick={handleProductClick}
        >
          <InfoIcon className="mr-2 h-5 w-5" />
          Más detalles
        </Button>
      </div>
    </div>
  );
}
