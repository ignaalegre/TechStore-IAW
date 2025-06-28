import React from "react";
import Link from "next/link";

function Hero() {
  return (
    <section className="relative   w-full h-[70vh] flex items-center justify-start text-white bg-black">
      {/* Fondo con imagen y gradiente */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent dark:from-black dark:via-black/60 dark:to-black/20" />
        <img
          src="/HomePageImages/white-banner.jpg"
          alt="Hardware"
          className="w-full h-full object-cover object-center"
        />
      </div>

      {/* Contenido sobre la imagen */}
      <div className="relative z-10 px-10  md:px-20 max-w-xl space-y-4">
        <h1 className="text-7xl ml-4 p-4 text-white font-light font-mono tracking-tight ">
          TechStore
        </h1>
        <p className="text-lg md:text-xl text-gray-200 dark:text-gray-400">
          Llevá tu equipo al siguiente nivel.
        </p>
        <Link
          href="/products?page=1"
          className="inline-block mt-4 no-underline bg-green-600 hover:bg-green-700 hover:scale-105 hover:shadow-2xl text-white px-6 py-3 rounded-lg transition"
        >
          Ver todos los productos
        </Link>
      </div>
    </section>
  );
}

export default Hero;
