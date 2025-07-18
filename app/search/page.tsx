// app/search/page.tsx
import { getProducts } from "@/app/actions/products/getProducts";
import { getCategories } from "../actions/categories/getCategories";
import SearchClientControls from "@/components/searchPage/SearchClientControls";
import MainCarrousel from "@/components/MainCarrousel";
import { Pagination } from "@/components/ui/pagination";
import { ProductCard } from "@/components/ProductCard";
import { Separator } from "@/components/ui/separator";
import { ResizableDemo } from "@/components/ResizableBanner";

export const metadata = {
    title: "TechStore - Buscar Productos",
    description: "Página de búsqueda"
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
    const {
        q = "",
        categoryId,
        minPrice,
        maxPrice,
        page = "1",
        pageSize = "12",
        sortBy,
    } = await searchParams;

    // Parseo y coerción:
    const params = {
        name: q || undefined,
        categoryId: categoryId ? parseInt(categoryId, 10) : undefined,
        minPrice: minPrice ? parseFloat(minPrice) : undefined,
        maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
        page: parseInt(page, 10),
        pageSize: parseInt(pageSize, 10),
        sort: sortBy,
        inStock: true
    };

    const result = await getProducts(params);
    const categories = await getCategories();

    if ("error" in result) {
        return <div className="p-8 text-red-600">Error: {result.error}</div>;
    }

    if ("error" in categories) {
        return <div className="p-8 text-red-600">Error: {result.error}</div>;
    }

    return (
        <div className="flex flex-col max-w-7xl mx-auto p-4">
            <MainCarrousel />

            <SearchClientControls categories={categories.data} pagination={result.pagination} filters={params} />

            {/* RESULTADOS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {result.data.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>

            <Separator className="my-8" />
            {/* Podés mantener aquí tu ResizableDemo u otros componentes */}
            <ResizableDemo />
        </div>
    );
}
