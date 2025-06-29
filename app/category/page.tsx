"use client";
import MainCarrousel from "@/components/MainCarrousel";
import { products as productsMock } from "@/lib/products"; // Assuming you have a local products file
import { ProductCard } from "@/components/ProductCard";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import { AArrowDown, ChevronDown, ChevronUp } from "lucide-react";
import { ResizableDemo } from "@/components/ResizableBanner";
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";
import { useSearchParams } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { categories } from "@/lib/categories";
import Image from "next/image";

export default function CategoryPage() {
  const searchParams = useSearchParams();

  const categoryParam = searchParams.get("c");

  /*const result = await getAllProductsByCategory();

  if ("error" in result) {
    return <div className="p-8">Error: {result.error}</div>;
  }

  const products = result.data;
  */

  const category = categories.find((c) => c.slug === categoryParam);
  const pagesNumber = 5; // Número total de páginas,  hardcodeado, deberia llegar x la API
  const pageParam = searchParams.get("page");
  const page = pageParam ? parseInt(pageParam, 10) : 1;
  const [activePage, setActivePage] = useState(page);
  const products = productsMock; //Hardcodeados, deberian llegar x la API
  const [selectedSort, setSelectedSort] = useState("name"); // valor por defecto

  if (!categoryParam || !categories.some((c) => c.slug === categoryParam)) {
    return (
      <div className="p-8 text-center">
        <h1 className="text-3xl font-bold text-gray-700 dark:text-gray-300">
          Categoría no encontrada
        </h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          La categoría especificada no existe.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col max-w-7xl justify-items-center items-center mx-auto">
      <MainCarrousel />

      <div className="mt-12 w-full max-w-6xl border-b-2 border-t-2  border-accent mb-4 py-8">
        <div className="relative  w-full h-[60vh] flex items-center justify-start text-white  ">
          {category && (
            <div className="absolute inset-0">
              <div className="absolute z-10  inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent dark:from-black dark:via-black/60 dark:to-black/20" />
              <Image
                src={category.image}
                alt={category.name}
                fill
                className="w-full h-full object-cover object-center"
              />
            </div>
          )}
          <div className="relative z-10 px-10  md:px-20 max-w-xl space-y-4">
            <h1 className="text-7xl ml-4 p-4 text-white font-light font-mono tracking-tight">
              {category?.name || "Categoría"}
            </h1>
          </div>
        </div>
      </div>

      <div className="flex md:justify-end md:mr-16 justify-center w-full max-w-5xl mb-4  ">
        <span className="text-gray-600 mt-2 dark:text-gray-400 mr-2 font-light text-sm">
          Ordenar por:
        </span>
        <Select value={selectedSort} onValueChange={setSelectedSort}>
          <SelectTrigger className="w-[180px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">
              Nombre <AArrowDown />
            </SelectItem>
            <SelectItem value="priceAsc">
              Menor Precio <ChevronDown />
            </SelectItem>
            <SelectItem value="priceDesc">
              Mayor Precio <ChevronUp />
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            {activePage > 1 && (
              <PaginationPrevious
                href={`?c=${category?.slug}&page=` + (activePage - 1)}
                className="text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 no-underline"
              />
            )}
          </PaginationItem>
          {Array.from({ length: pagesNumber }, (_, index) => (
            <PaginationItem key={index}>
              <PaginationLink
                href={`?c=${category?.slug}&page=` + (index + 1)}
                isActive={activePage === index + 1}
                onClick={() => setActivePage(index + 1)}
                className="text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 no-underline"
              >
                {index + 1}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            {activePage < pagesNumber && (
              <PaginationNext
                href={`?c=${category?.slug}&page=` + (activePage + 1)}
                className="text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 no-underline"
              />
            )}
          </PaginationItem>
        </PaginationContent>
      </Pagination>

      <Separator className="my-4 mt-8 mb-8" />

      <ResizableDemo />
    </div>
  );
}
