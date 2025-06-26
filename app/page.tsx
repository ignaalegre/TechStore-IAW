"use client";

import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { ProductsCarrousel } from "@/components/ProductsCarrousel";

export default function HomePage() {
  return (
    <div className=" flex-col text-center bg-gradient-to-b from-gray-100/30 to-gray-200/30 dark:from-gray-800/30 dark:to-gray-900/30 min-h-screen">
      <div className="w-full  mx-auto ">
        <Hero />
      </div>
      <h1 className="font-extrabold mt-12 font-mono text-5xl text-gray-600 dark:text-gray-400">
        Productos Destacados
      </h1>
      <ProductsCarrousel />
    </div>
  );
}
