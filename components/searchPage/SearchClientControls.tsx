"use client"
import { Category } from "@prisma/client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { AArrowDown, AArrowUp, ChevronDown, ChevronUp, SearchIcon } from "lucide-react";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "../ui/pagination";

type Filters = {
    name?: string;
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    page: number;
    pageSize: number;
    sortBy?: string;
};

export default function SearchClientControls({
    categories,
    pagination,
    filters,
}: {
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
    const [categoryId, setCategoryId] = useState(
        filters.categoryId?.toString() ?? ""
    );
    const [minPrice, setMinPrice] = useState(filters.minPrice?.toString() ?? "");
    const [maxPrice, setMaxPrice] = useState(filters.maxPrice?.toString() ?? "");
    const [activePage, setActivePage] = useState(filters.page);
    const [sortBy, setSortBy] = useState<
        "name-asc" | "name-desc" | "price-asc" | "price-desc"
    >((filters.sortBy as any) ?? "name-asc");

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

    const onSortChange = (newSortBy: string) => {
        setSortBy(newSortBy as any);
        const params = new URLSearchParams();
        if (name) params.set("q", name);
        if (categoryId) params.set("categoryId", categoryId);
        if (minPrice) params.set("minPrice", minPrice);
        if (maxPrice) params.set("maxPrice", maxPrice);
        params.set("page", "1");
        params.set("pageSize", filters.pageSize.toString());
        params.set("sortBy", newSortBy);
        router.push(`/search?${params.toString()}`);
        setActivePage(1);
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

    return (
        <>
            {/* FILTROS */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 my-6">
                <Input
                    placeholder="Producto..."
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && onSearch()}
                />
                <Select
                    value={categoryId}
                    onValueChange={(v) => {
                        if (v === "all") {
                            setCategoryId("");
                        } else {
                            setCategoryId(v);
                        }
                    }}
                >
                    <SelectTrigger aria-label="Seleccionar categoría">
                        <SelectValue placeholder="Categoría" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todas las categorías</SelectItem>
                        {categories.map((cat) => (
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
                    onChange={(e) => setMinPrice(e.target.value)}
                />
                <Input
                    type="number"
                    placeholder="Precio máx."
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && onSearch()}
                />
                <Button onClick={onSearch} className="col-span-1 md:col-span-4">
                    <SearchIcon /> Buscar
                </Button>
            </div>

            {/* ORDEN */}
            <div className="flex items-center mb-4">
                <span className="mr-2 text-sm">Ordenar por:</span>
                <Select value={sortBy} onValueChange={onSortChange}>
                    <SelectTrigger className="w-40" aria-label="Ordenar productos">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="name-asc">
                            Nombre <AArrowDown />
                        </SelectItem>
                        <SelectItem value="name-desc">
                            Nombre <AArrowUp />
                        </SelectItem>
                        <SelectItem value="price-asc">
                            Menor precio <ChevronDown />
                        </SelectItem>
                        <SelectItem value="price-desc">
                            Mayor precio <ChevronUp />
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* PAGINACIÓN */}
            <Pagination className="mt-8">
                <PaginationContent>
                    <PaginationItem>
                        {activePage > 1 && (
                            <PaginationPrevious href={buildSearchURL(activePage - 1)} />
                        )}
                    </PaginationItem>
                    {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
                        (n) => (
                            <PaginationItem key={n}>
                                <PaginationLink
                                    href={buildSearchURL(n)}
                                    isActive={activePage === n}
                                >
                                    {n}
                                </PaginationLink>
                            </PaginationItem>
                        )
                    )}
                    <PaginationItem>
                        {activePage < pagination.totalPages && (
                            <PaginationNext href={buildSearchURL(activePage + 1)} />
                        )}
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </>
    )
}