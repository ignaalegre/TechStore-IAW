import React from "react";
import Link from "next/link";

function Hero() {
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-start text-white bg-black overflow-hidden">
      {/* Fondo con imagen y gradiente */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/60 z-0" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-black/20 to-black/10 dark:from-black/90 dark:via-black/60 dark:to-black/20 z-10" />
        <img
          src="/HomePageImages/white-banner.jpg"
          alt="Hardware"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Contenido sobre la imagen */}
      <div className="relative z-10 px-6 sm:px-10 md:px-20 max-w-xl space-y-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light font-mono tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] text-white ">
          TechStore
        </h1>

        <p className="text-base sm:text-lg md:text-xl font-light text-white dark:text-muted-foreground">
          Llevá tu equipo al siguiente nivel.
        </p>

        <Link
          href="/products?page=1"
          className="inline-block mt-2 sm:mt-4 no-underline bg-green-700 hover:bg-green-800 hover:scale-105 hover:shadow-2xl text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] px-4 sm:px-6 py-2 sm:py-3 rounded-lg transition text-sm sm:text-base"
        >
          Ver todos los productos
        </Link>
      </div>
    </section>
  );
}

export default Hero;
