import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductCard } from "../ProductCard";
import { Product } from "@/lib/products"; // Adjust the import path as necessary
import { products as productsMock } from "@/lib/products"; // Assuming you have a local products file

export function ProductsCarrousel({ products }: { products: Product[] }) {
  return (
    <div className="flex max-w- mx-auto px-8 py-8 md:px-16 bg:gray-400 dark:bg-gray-950 rounded-lg">
      <Carousel
        opts={{
          align: "center",
        }}
        className="w-full max-w-7xl mx-auto"
      >
        <CarouselContent className="flex-row gap-6 md:gap-4  ">
          {products.map((product, index) => (
            <CarouselItem
              key={index}
              className=" lg:basis-1/2 xl:basis-1/3 flex-shrink-0"
            >
              <div className="mt-8 mb-8">
                <ProductCard product={product} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
