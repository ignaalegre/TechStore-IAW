"use client";

import * as React from "react";
import Autoplay from "embla-carousel-autoplay";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";

export function Header() {
  const plugin = React.useRef(Autoplay({ delay: 5000 }));

  return (
    <div className="bg-gray-100 dark:bg-gray-900 pt-2  ">
      <Carousel
        opts={{
          align: "start",
          loop: true,
          watchDrag: false,
        }}
        plugins={[plugin.current]}
        orientation="horizontal"
        className="w-full h-8 "
      >
        <CarouselContent>
          <CarouselItem>
            <h1 className="text-md text-gray-600 dark:text-gray-400 font-mono font-light text-center mb-4">
              12 Cuotas sin interés con Mercado Pago.
            </h1>
          </CarouselItem>
          <CarouselItem>
            <h1 className="text-md text-gray-600 dark:text-gray-400 font-mono font-light text-center mb-4">
              Envios gratis a todo el país a partir de ${PRECIO_ENVIO_GRATIS}.
            </h1>
          </CarouselItem>
          <CarouselItem>
            <h1 className="text-md text-gray-600 dark:text-gray-400 font-mono font-light text-center mb-4">
              Armado y Asesoramiento personalizado.
            </h1>
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </div>
  );
}
export default Header;
