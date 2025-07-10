// app/search/SearchClient.tsx
"use client";
import Link from "next/link";
import { Category, Product } from "@prisma/client";
import MainCarrousel from "@/components/MainCarrousel";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import {
    Select, SelectTrigger, SelectValue, SelectContent, SelectItem
} from "@/components/ui/select";
import {
    Pagination, PaginationContent, PaginationItem,
    PaginationLink, PaginationPrevious, PaginationNext
} from "@/components/ui/pagination";
import { Separator } from "@/components/ui/separator";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SearchIcon, ChevronDown, ChevronUp, AArrowDown, AArrowUp } from "lucide-react";

type Filters = {
    name?: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    page: number;
    pageSize: number;
    sortBy?: string;
};

export default function SearchClient({
    products,
    categories,
    pagination,
    filters,
}: {
    products: Product[];
    categories: Category[];
    pagination: {
        total: number;
        totalPages: number;
        currentPage: number;
        pageSize: number;
    };
    filters: Filters;
}) {
    const router = useRouter();

    // Local state para inputs controlados
    const [name, setName] = useState(filters.name ?? "");
    const [categoryId, setCategoryId] = useState(filters.categoryId?.toString() ?? "");
    const [minPrice, setMinPrice] = useState(filters.minPrice?.toString() ?? "");
    const [maxPrice, setMaxPrice] = useState(filters.maxPrice?.toString() ?? "");
    const [activePage, setActivePage] = useState(filters.page);
    const [sortBy, setSortBy] = useState<"name-asc" | "name-desc" | "price-asc" | "price-desc">(
        (filters.sortBy as any) ?? "name-asc"
    );

    const onSearch = () => {
        const params = new URLSearchParams();
        if (name) params.set("q", name);
        if (categoryId) params.set("categoryId", categoryId);
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        params.set("page", "1");
        params.set("pageSize", filters.pageSize.toString());
        if (sortBy) params.set("sortBy", sortBy);
        router.push(`/search?${params.toString()}`);
        setActivePage(1);
    };

    const onPageChange = (page: number) => {
        const params = new URLSearchParams();
        if (name) params.set("q", name);
        if (categoryId) params.set("categoryId", categoryId);
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        params.set("page", page.toString());
        params.set("pageSize", filters.pageSize.toString());
        if (sortBy) params.set("sortBy", sortBy);
        router.push(`/search?${params.toString()}`);
        setActivePage(page);
    };

    function buildSearchURL(page: number) {
        const params = new URLSearchParams();
        if (name) params.set("q", name);
        if (categoryId) params.set("categoryId", categoryId);
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        if (sortBy) params.set("sortBy", sortBy);
        params.set("page", page.toString());
        params.set("pageSize", filters.pageSize.toString());
        return `/search?${params.toString()}`;
    }

    // Ejemplo estático de categorías; podés reemplazarlo por fetch si querés

    return (
        <div className="flex flex-col max-w-7xl mx-auto p-4">
            <MainCarrousel />

            {/* FILTROS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-6">
                <Input
                    placeholder="Producto..."
                    value={name}
                    onChange={e => setName(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && onSearch()}
                />

                <Select
                    value={categoryId}
                    onValueChange={v => {
                        if (v === "all") {
                            setCategoryId("");
                        } else {
                            setCategoryId(v);
                        }
                    }}
                >
                    <SelectTrigger aria-label="Seleccionar categoría"><SelectValue placeholder="Categoría" /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todas las categorías</SelectItem>
                        {categories.map(cat => (
                            <SelectItem key={cat.id} value={cat.id.toString()}>
                                {cat.name}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Input
                    type="number"
                    placeholder="Precio mín."
                    value={minPrice}
                    onChange={e => setMinPrice(e.target.value)}
                />

                <Input
                    type="number"
                    placeholder="Precio máx."
                    value={maxPrice}
                    onChange={e => setMaxPrice(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && onSearch()}
                />

                <Button onClick={onSearch} className="col-span-1 md:col-span-4">
                    <SearchIcon /> Buscar
                </Button>
            </div>

            {/* ORDEN */}
            <div className="flex items-center mb-4">
                <span className="mr-2 text-sm">Ordenar por:</span>
                <Select value={sortBy} onValueChange={v => setSortBy(v as any)}>
                    <SelectTrigger className="w-40" aria-label="Ordenar productos"><SelectValue /></SelectTrigger>
                    <SelectContent>
                        <SelectItem value="name-asc">Nombre <AArrowDown /></SelectItem>
                        <SelectItem value="name-desc">Nombre <AArrowUp /></SelectItem>
                        <SelectItem value="price-asc">Menor precio <ChevronDown /></SelectItem>
                        <SelectItem value="price-desc">Mayor precio <ChevronUp /></SelectItem>
                    </SelectContent>
                </Select>

            </div>

            {/* RESULTADOS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map(p => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>

            {/* PAGINACIÓN */}
            <Pagination className="mt-8">
                <PaginationContent>
                    <PaginationItem>
                        {activePage > 1 && (
                            <PaginationPrevious href={buildSearchURL(activePage - 1)} />
                        )}
                    </PaginationItem>
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(n => (
                        <PaginationItem key={n}>
                            <PaginationLink
                                href={buildSearchURL(n)}
                                isActive={activePage === n}
                            >
                                {n}
                            </PaginationLink>
                        </PaginationItem>
                    ))}
                    <PaginationItem>
                        {activePage < pagination.totalPages && (
                            <PaginationNext href={buildSearchURL(activePage + 1)} />
                        )}
                    </PaginationItem>
                </PaginationContent>
            </Pagination>

            <Separator className="my-8" />
            {/* Podés mantener aquí tu ResizableDemo u otros componentes */}
        </div>
    );
}
