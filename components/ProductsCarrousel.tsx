import * as React from "react";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ProductCard } from "./ProductCard";

export function ProductsCarrousel() {
  return (
    <div className="max-w- mx-auto px-8 py-8 md:px-16 bg:gray-400 dark:bg-gray-950 rounded-lg">
      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full "
      >
        <CarouselContent className="flex-row gap-6 md:gap-4 ">
          {Array.from({ length: 5 }).map((_, index) => (
            <CarouselItem
              key={index}
              className=" md:basis-1/2 lg:basis-1/3  xl:basis-1/4 2xl:basis-1/5 flex-shrink-0"
            >
              <div className="mt-8 mb-8">
                <ProductCard />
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
