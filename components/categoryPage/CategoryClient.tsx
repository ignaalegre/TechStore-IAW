"use client";
import { Product } from "@prisma/client";
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import MainCarrousel from "@/components/MainCarrousel";
import { ResizableDemo } from "@/components/ResizableBanner";
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationPrevious,
    PaginationNext,
    PaginationEllipsis,
    PaginationLink,
} from "@/components/ui/pagination";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { ChevronDown, ChevronUp, AArrowDown } from "lucide-react";

export default function CategoryClient({
    products,
    pagination,
    category,
}: {
    products: Product[];
    pagination: {
        total: number;
        totalPages: number;
        currentPage: number;
        pageSize: number;
    };
    category: {
        id: number;
        name: string;
        slug: string;
        image: string;
    };
}) {
    const router = useRouter();
    const [activePage, setActivePage] = useState(pagination.currentPage);
    const [selectedSort, setSelectedSort] = useState("name");

    const handlePageChange = (page: number) => {
        router.push(`/category?c=${category.slug}&page=${page}`);
        setActivePage(page);
    };

    const sortedProducts = [...products];
    if (selectedSort === "name") {
        sortedProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (selectedSort === "priceAsc") {
        sortedProducts.sort((a, b) => a.price - b.price);
    } else if (selectedSort === "priceDesc") {
        sortedProducts.sort((a, b) => b.price - a.price);
    }

    return (
        <div className="flex flex-col max-w-7xl items-center mx-auto">
            <MainCarrousel />

            {/* Banner de categoría */}
            <div className="mt-12 w-full max-w-6xl border-b-2 border-t-2 border-accent mb-4 py-8">
                <div className="relative w-full h-[60vh] flex items-center justify-start text-white">
                    <div className="absolute inset-0">
                        <div className="absolute z-10 inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent dark:from-black dark:via-black/60 dark:to-black/20" />
                        <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            className="w-full h-full object-cover object-center"
                        />
                    </div>
                    <div className="relative z-10 px-10 md:px-20 max-w-xl space-y-4">
                        <h1 className="text-7xl ml-4 p-4 text-white font-light font-mono tracking-tight">
                            {category.name}
                        </h1>
                    </div>
                </div>
            </div>

            {/* Ordenamiento */}
            <div className="flex md:justify-end md:mr-16 justify-center w-full max-w-5xl mb-4">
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

            {/* Lista de productos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>

            {/* Paginación */}
            <Pagination className="mt-6">
                <PaginationContent>
                    <PaginationItem>
                        {activePage > 1 && (
                            <PaginationPrevious onClick={() => handlePageChange(activePage - 1)} />
                        )}
                    </PaginationItem>
                    {Array.from({ length: pagination.totalPages }, (_, index) => {
                        const page = index + 1;
                        return (
                            <PaginationItem key={page}>
                                <PaginationLink
                                    onClick={() => handlePageChange(page)}
                                    isActive={activePage === page}
                                >
                                    {page}
                                </PaginationLink>
                            </PaginationItem>
                        );
                    })}
                    {pagination.totalPages > 5 && <PaginationEllipsis />}
                    <PaginationItem>
                        {activePage < pagination.totalPages && (
                            <PaginationNext onClick={() => handlePageChange(activePage + 1)} />
                        )}
                    </PaginationItem>
                </PaginationContent>
            </Pagination>

            <Separator className="my-8" />
            <ResizableDemo />
        </div>
    );
}
