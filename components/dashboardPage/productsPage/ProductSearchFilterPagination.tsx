"use client"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Category } from "@prisma/client";
import { Search } from "lucide-react";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";

interface ProductSearchFilterPaginationProps {
    categories: Category[];
    pagination: {
        currentPage: number;
        totalPages: number;
    };
}

export default function ProductSearchFilterPagination({
    categories,
    pagination,
}: ProductSearchFilterPaginationProps) {
    const searchParams = useSearchParams();
    const router = useRouter();

    const initialSearch = searchParams.get("q") ?? "";
    const initialCategory = searchParams.get("category") ?? "all";

    const [searchTerm, setSearchTerm] = useState(initialSearch);
    const [selectedCategory, setSelectedCategory] = useState(initialCategory);

    const applyFilters = () => {
        const params = new URLSearchParams();
        if (searchTerm.trim()) params.set("q", searchTerm.trim());
        if (selectedCategory !== "all") params.set("category", selectedCategory);
        params.set("page", "1"); // reinicia a página 1 cuando se aplican filtros
        router.push(`?${params.toString()}`);
    };

    const categorySlug = selectedCategory;
    const pages = Array.from(
        { length: pagination.totalPages },
        (_, index) => index + 1
    );

    return (
        <>
            <Card>
                <CardHeader>
                    <CardTitle>Gestión de productos</CardTitle>
                    <CardDescription>
                        Administra los productos de tu tienda, agrega, edita o
                        activa/desactiva productos.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div className="flex flex-1 items-center space-x-2">
                            <Search className="h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Buscar productos por nombre..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") applyFilters();
                                }}
                                className="max-w-sm"
                            />
                        </div>
                        <Select
                            value={selectedCategory}
                            onValueChange={(value) => {
                                setSelectedCategory(value);
                                // aplicar inmediatamente
                                const params = new URLSearchParams();
                                if (searchTerm.trim()) params.set("q", searchTerm.trim());
                                if (value !== "all") params.set("category", value);
                                params.set("page", "1");
                                router.push(`?${params.toString()}`);
                            }}
                        >
                            <SelectTrigger className="w-[180px]" aria-label="Seleccionar categoría">
                                <SelectValue placeholder="Filtrar por categoría." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Todas</SelectItem>
                                {categories.map((category) => (
                                    <SelectItem
                                        key={category.id}
                                        value={category.id.toString()}
                                    >
                                        {category.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Paginación */}
            <Pagination className="mt-6">
                <PaginationContent>
                    {pagination.currentPage > 1 && (
                        <PaginationItem>
                            <PaginationPrevious
                                href={`?category=${categorySlug}&q=${searchTerm}&page=${pagination.currentPage - 1}`}
                            />
                        </PaginationItem>
                    )}

                    {pages.map((page) => (
                        <PaginationItem key={page}>
                            <PaginationLink
                                href={`?category=${categorySlug}&q=${searchTerm}&page=${page}`}
                                isActive={pagination.currentPage === page}
                            >
                                {page}
                            </PaginationLink>
                        </PaginationItem>
                    ))}

                    {pagination.totalPages > 5 && <PaginationEllipsis />}

                    {pagination.currentPage < pagination.totalPages && (
                        <PaginationItem>
                            <PaginationNext
                                href={`?category=${categorySlug}&q=${searchTerm}&page=${pagination.currentPage + 1}`}
                            />
                        </PaginationItem>
                    )}
                </PaginationContent>
            </Pagination>
        </>
    );
}
