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
    <div className="relative w-screen rounded-none shadow-none">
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
          <CarouselItem>
            <div className="relative w-full">
              <Image
                src="/HomePageImages/amdryzen.jpeg"
                alt="Hero Image 1"
                width={1920}
                height={0}
                className="w-full h-auto object-cover shadow-lg"
              />
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="relative w-full">
              <Image
                src="/HomePageImages/aorus-banner.png"
                alt="Hero Image 2"
                width={1920}
                height={0}
                className="w-full h-auto object-cover shadow-lg"
              />
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="relative w-full">
              <Image
                src="/HomePageImages/asus-rtx.jpeg"
                alt="Hero Image 2"
                width={1920}
                height={0}
                className="w-full h-auto object-cover shadow-lg"
              />
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="relative w-full">
              <Image
                src="/HomePageImages/asusrog.jpeg"
                alt="Hero Image 2"
                width={1920}
                height={0}
                className="w-full h-auto object-cover shadow-lg"
              />
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="relative w-full">
              <Image
                src="/HomePageImages/g923.png"
                alt="Hero Image 2"
                width={1920}
                height={0}
                className="w-full h-auto object-cover shadow-lg"
              />
            </div>
          </CarouselItem>
          <CarouselItem>
            <div className="relative w-full">
              <Image
                src="/HomePageImages/predator.jpeg"
                alt="Hero Image 2"
                width={1920}
                height={0}
                className="w-full h-auto object-cover shadow-lg"
              />
            </div>
          </CarouselItem>
        </CarouselContent>

        {/* Botones posicionados dentro del carrusel */}
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 bg-gray-300/50  dark:bg-black/50 " />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 bg-gray-300/50 dark:bg-black/50  " />
      </Carousel>
    </div>
  );
}

export default MainCarrousel;
