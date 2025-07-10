"use client";
import React from "react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";
import Autoplay from "embla-carousel-autoplay";

function MainCarrousel() {
  return (
    <div className="relative w-full">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 7000,
          }),
        ]}
      >
        <CarouselContent>
          {[
            "amdryzen.jpeg",
            "aorus-banner.png",
            "asus-rtx.jpeg",
            "asusrog.jpeg",
            "g923.png",
            "predator.jpeg",
          ].map((fileName, index) => (
            <CarouselItem key={index}>
              <div className="relative w-full aspect-[32/10]">
                <Image
                  src={`/HomePageImages/${fileName}`}
                  alt={`Banner ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="100vw"
                  priority={index === 0}
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-300/50 dark:bg-black/50" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-300/50 dark:bg-black/50" />
      </Carousel>
    </div>
  );
}

export default MainCarrousel;
