"use client";

import Link from "next/link";
import Image from "next/image";
import MainCarrousel from "@/components/MainCarrousel";
import { ProductCard } from "@/components/ProductCard";
import { ProductsCarrousel } from "@/components/ProductsCarrousel";
import CategoriesPanel from "@/components/CategoriesPanel";
import Hero from "@/components/Hero";
import { ResizableDemo } from "@/components/ResizableDemo";
import { products as productsMock } from "@/lib/products"; // Assuming you have a local products file

export default function HomePage() {
  const products = productsMock;
  return (
    <div className="flex justify-center items-center flex-col max-w   text-center bg-gradient-to-b   min-h-screen">
      <Hero />

      <div className=" w-full mt-8 max-w-7xl border-accent border-b-2 border-t-2 py-8   ">
        <h1 className="font-light font-mono text-4xl text-gray-600 dark:text-gray-400">
          Productos Destacados
        </h1>
      </div>

      <div className="max-w-9/12 w-full">
        <ProductsCarrousel products={products} />
      </div>

      <MainCarrousel />

      <div className="w-full mt-8 max-w-7xl mt-12 border-accent border-b-2 border-t-2 py-8">
        <h1 className="font-light font-mono text-2xl text-gray-600 dark:text-gray-400">
          Explorá nuestras Categorías principales
        </h1>
      </div>

      <div className="max-w-7xl w-full">
        <CategoriesPanel />
      </div>

      <div className="w-full max-w-7xl mt-12 border-accent border-b-2 border-t-2 py-8">
        <h1 className="font-light font-mono text-2xl text-gray-600 dark:text-gray-400">
          Los más vendidos.
        </h1>
      </div>

      <div className="w-full flex justify-center  dark:bg-gray-950 ">
        <div className="max-w-9/12 w-full">
          <ProductsCarrousel products={products} />
        </div>
      </div>

      <div className="max-w-7xl w-full ">
        <ResizableDemo />
      </div>

      <div className="w-full max-w-7xl mt-2 border-accent  border-t-2  py-8">
        <h1 className="font-light font-mono text-2xl text-gray-600 dark:text-gray-400">
          Encontrá las mejores marcas.
        </h1>
      </div>

      <div className="flex justify-center mb-8 gap-16 lg:gap-12   border-b-2  flex-wrap dark:invert dark:brightness-125 dark:contrast-150 mt-8 ">
        <Image
          src="/HomePageImages/intel.png"
          alt="Intel"
          width={160}
          style={{ objectFit: "contain" }}
          height={0}
        />
        <Image
          src="/HomePageImages/amd.png"
          alt="AMD"
          style={{ objectFit: "contain" }}
          width={160}
          height={0}
        />
        <Image
          src="/HomePageImages/nvidia.png"
          alt="NVIDIA"
          style={{ objectFit: "contain" }}
          width={160}
          height={0}
        />
        <Image
          src="/HomePageImages/aorus.png"
          alt="AORUS"
          style={{ objectFit: "contain" }}
          width={140}
          height={0}
        />
        <Image
          src="/HomePageImages/rog.png"
          alt="ROG"
          style={{ objectFit: "contain" }}
          width={160}
          height={0}
        />
        <Image
          src="/HomePageImages/msi.png"
          alt="MSI"
          style={{ objectFit: "contain" }}
          width={120}
          height={0}
        />
      </div>

      <MainCarrousel />

      <div className=" w-full max-w-7xl mt-2 border-accent  border-t-2 py-8">
        <h1 className="font-light font-mono text-2xl text-gray-600 dark:text-gray-400">
          Contá con nosotros para lo que necesites.
        </h1>
      </div>

      <div className="w-full max-w-7xl mb-4 mx-auto py-10 px-6 text-center grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-sm border-b-2 border-accent">
        <div>
          <span className="text-3xl">🚚</span>
          <h3 className="font-semibold mt-2 text-grey-700 dark:text-gray-100">
            Envíos a todo el país
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Rápido y seguro, desde nuestro depósito.
          </p>
        </div>
        <div>
          <span className="text-3xl">💳</span>
          <h3 className="font-semibold mt-2 text-grey-700 dark:text-gray-100">
            12 cuotas sin interés
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Pagá como quieras, sin recargo.
          </p>
        </div>
        <div>
          <span className="text-3xl">🛠️</span>
          <h3 className="font-semibold mt-2 text-grey-700 dark:text-gray-100">
            Armado profesional
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Asesoramiento para tu setup ideal.
          </p>
        </div>
        <div>
          <span className="text-3xl">📞</span>
          <h3 className="font-semibold mt-2 text-grey-700 dark:text-gray-100">
            Atención personalizada
          </h3>
          <p className="text-gray-500 dark:text-gray-400">
            Te respondemos en menos de 24hs.
          </p>
        </div>
      </div>
    </div>
  );
}
