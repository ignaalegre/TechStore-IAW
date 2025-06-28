"use client";
import Link from "next/link";
import { getAllProducts } from "@/app/actions/getAllProducts";
import { Product } from "@prisma/client";
import MainCarrousel from "@/components/MainCarrousel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
import { AArrowDown, ChevronDown, ChevronUp, SearchIcon } from "lucide-react";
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
import { useRouter, useSearchParams } from "next/navigation";
import { Separator } from "@/components/ui/separator";

export default function searchPage() {
  /*const result = await getAllProducts();

  if ("error" in result) {
    return <div className="p-8">Error: {result.error}</div>;
  }

  const products = result.data;
  */
  const router = useRouter();
  const searchParams = useSearchParams();
  const pagesNumber = 5; // Número total de páginas,  hardcodeado deberia llegar x la API
  const pageParam = searchParams.get("page");
  const page = pageParam ? parseInt(pageParam, 10) : 1;
  const searchQuery = searchParams.get("q") || "";
  const [activePage, setActivePage] = useState(page);
  const products = productsMock; // Hardcodeados, deberian llegar x la API
  const [selectedSort, setSelectedSort] = useState("name"); // valor por defecto
  const [searchTerm, setSearchTerm] = useState(searchQuery);

  const handleSearch = () => {
    router.push(`/search?q=${encodeURIComponent(searchTerm)}&page=1`);
    setActivePage(1);
  };

  return (
    <div className="flex flex-col max-w-7xl justify-items-center items-center mx-auto">
      <MainCarrousel />
      <div className="flex flex-row  w-full max-w-6xl mt-8 mb-4">
        <div className=" flex w-full max-w-3xl   items-center gap-2">
          <Input
            type="search"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />
          <Button
            type="button"
            variant="outline"
            className="text-muted-foreground"
            onClick={handleSearch}
          >
            <SearchIcon />
          </Button>
        </div>

        <div className="flex md:justify-end md:mr-16 justify-center w-full max-w-5xl   ">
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
      </div>

      <div className="mb-4 items-center text-center border-b-2  border-accent py-8 w-full max-w-6xl  gap-4  ">
        <h1 className="text-2xl font-mono font-light text-muted-foreground">
          {" "}
          Resultados de tu busqueda:
        </h1>
        <h2 className="text-xl font-bold text-primary">{searchQuery}</h2>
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
                href={`?q=${searchQuery}&page=` + (activePage - 1)}
                className="text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 no-underline"
              />
            )}
          </PaginationItem>
          {Array.from({ length: pagesNumber }, (_, index) => (
            <PaginationItem key={index}>
              <PaginationLink
                href={`?q=${searchQuery}&page=` + (index + 1)}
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
                href={`?q=${searchQuery}&page=` + (activePage + 1)}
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
