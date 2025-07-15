import { getProductById } from "@/app/actions/products/getProductById";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import ProductPageImage from "@/components/productPage/ProductPageImage";
import { Card, CardContent } from "@/components/ui/card";
import CartRelated from "@/components/productPage/CartRelated";
import Link from "next/link";


export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const id = (await params).id;
  const result = await getProductById(id);

  if ("error" in result) {
    return {
      title: "Producto no encontrado",
      description: "Este producto no existe o fue eliminado.",
    };
  }

  const product = result.data;

  return {
    title: `${product.name} - ${product.manufacturer}`,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const result = await getProductById((await params).id);

  if ('error' in result) {
    return notFound(); // Muestra automáticamente la página 404
  }

  const product = result.data;

  if (!product) {
    return <p>Error al cargar el producto.</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Image Carousel Section */}
        <div className="relative">
          <Carousel className="w-full max-w-2xl mx-auto p-8">
            <CarouselContent>
              {product && (
                <CarouselItem>
                  <div className="relative">
                    <Card>
                      <CardContent className="p-0">
                        <div className="relative aspect-square">
                          <ProductPageImage product={product} />
                          {!product.inStock && (
                            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 rounded-lg">
                              <span className="text-white text-xl  bg-red-600 px-4 py-2 rounded-lg">
                                No disponible
                              </span>
                            </div>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              )}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>
        </div>

        <div
          className={`space-y-6 bg-accent p-8 border-gray-400 rounded-xl max-w-7xl transition-all duration-300 ${!product.inStock ? "opacity-60" : ""
            }`}
        >
          <div className="pr-16 pl-16 pt-8">
            <div>
              <h1 className="text-3xl text-muted-foreground font-mono font-light text-center mb-2">
                {product.name}
              </h1>
              {!product.inStock && (
                <div className="text-center mb-4">
                  <span className="inline-block bg-red-100 text-red-800 text-sm font-medium px-3 py-1 rounded-full">
                    Sin stock
                  </span>
                </div>
              )}
              <div>
                <p className="text-gray-600 dark:text-gray-200 leading-relaxed mb-4 mt-4">
                  {product.description}
                </p>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`text-3xl font-extrabold transition-colors duration-300 ${!product.inStock
                    ? "text-gray-400 dark:text-gray-500"
                    : "text-gray-900 dark:text-white"
                    }`}
                >
                  ${product.price.toFixed(2)}
                </span>
              </div>
            </div>

            <CartRelated product={product} />
          </div>
        </div>
      </div>

      <div
        className={`mt-12 max-w-6xl mx-auto px-4 transition-all duration-300 ${!product.inStock ? "opacity-60" : ""
          }`}
      >
        <div className="mt-6 space-y-4">
          <h1 className="text-lg font-light text-muted-foreground font-mono">
            Detalles Adicionales
          </h1>
          <ul className="list-disc pl-5 text-gray-600 dark:text-gray-400 gap-2">
            <li>Fabricante: {product.manufacturer}</li>
            <li>Modelo: {product.model}</li>
            <li>
              Categoría:{" "}
              <Link
                href={`/category?c=${product.category.slug}`}
                className="text-blue-600 hover:underline"
              >
                {product.category.name}
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
