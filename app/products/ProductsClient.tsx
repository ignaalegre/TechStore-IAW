"use client";

import type { Product } from "@prisma/client";
import { ProductCard } from "@/components/ProductCard";
import MainCarrousel from "@/components/MainCarrousel";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { useState, useMemo } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ResizableDemo } from "@/components/ResizableBanner";

interface Props {
  products: Product[];
  pagination: {
    currentPage: number;
    totalPages: number;
    total: number;
    pageSize: number;
  };
}

export default function ProductsClient({ products, pagination }: Props) {
  const [selectedSort, setSelectedSort] = useState("name");

  const sortedProducts = useMemo(() => {
    const productsCopy = [...products];

    switch (selectedSort) {
      case "name":
        return productsCopy.sort((a, b) => a.name.localeCompare(b.name));
      case "priceAsc":
        return productsCopy.sort((a, b) => a.price - b.price);
      case "priceDesc":
        return productsCopy.sort((a, b) => b.price - a.price);
      default:
        return productsCopy;
    }
  }, [products, selectedSort]);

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
          <SelectTrigger className="w-[180px]" aria-label="Ordenar productos">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Nombre</SelectItem>
            <SelectItem value="priceAsc">Menor Precio</SelectItem>
            <SelectItem value="priceDesc">Mayor Precio</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <Pagination>
        <PaginationContent>
          {pagination.currentPage > 1 && (
            <PaginationItem>
              <PaginationPrevious
                href={`?page=${pagination.currentPage - 1}`}
              />
            </PaginationItem>
          )}
          {Array.from({ length: pagination.totalPages }, (_, index) => (
            <PaginationItem key={index}>
              <PaginationLink
                href={`?page=${index + 1}`}
                isActive={pagination.currentPage === index + 1}
              >
                {index + 1}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          {pagination.currentPage < pagination.totalPages && (
            <PaginationItem>
              <PaginationNext href={`?page=${pagination.currentPage + 1}`} />
            </PaginationItem>
          )}
        </PaginationContent>
      </Pagination>
      <Separator className="my-4 mt-8 mb-8" />
      <ResizableDemo />
    </div>
  );
}
