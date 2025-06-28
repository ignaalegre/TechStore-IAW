"use client";
import Link from "next/link";
import { getAllProducts } from "@/app/actions/getAllProducts";
import { Product } from "@prisma/client";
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

export default function ProductsPage() {
  /*const result = await getAllProducts();

  if ("error" in result) {
    return <div className="p-8">Error: {result.error}</div>;
  }

  const products = result.data;
  */
  const searchParams = useSearchParams();
  const pagesNumber = 5; // Número total de páginas,  hardcodeado deberia llegar x la API
  const pageParam = searchParams.get("page");
  const page = pageParam ? parseInt(pageParam, 10) : 1;
  const [activePage, setActivePage] = useState(page);
  const products = productsMock; // Hardcodeados, deberian llegar x la API
  const [selectedSort, setSelectedSort] = useState("name"); // valor por defecto

  return (
    <div className="flex flex-col max-w-7xl items-center mx-auto">
      <MainCarrousel />

      <div className="mt-12 w-full max-w-7xl border-b-2 border-t-2 border-accent mb-4 py-8">
        <h1 className="w-full text-center font-light font-mono text-2xl text-gray-600 dark:text-gray-400">
          Descubrí nuestros productos
        </h1>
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
                href={"?page=" + (activePage - 1)}
                className="text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 no-underline"
              />
            )}
          </PaginationItem>
          {Array.from({ length: pagesNumber }, (_, index) => (
            <PaginationItem key={index}>
              <PaginationLink
                href={"?page=" + (index + 1)}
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
                href={"?page=" + (activePage + 1)}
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
