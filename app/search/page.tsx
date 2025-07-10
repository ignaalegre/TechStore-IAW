// app/search/page.tsx
import { getProducts } from "@/app/actions/products/getProducts";
import SearchClient from "../../components/searchPage/SearchClient";
import { getCategories } from "../actions/categories/getCategories";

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
        sort: sortBy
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
        <SearchClient
            products={result.data}
            categories={categories.data}
            pagination={result.pagination}
            filters={params}
        />
    );
}
