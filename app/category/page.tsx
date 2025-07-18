import { getProducts } from "@/app/actions/products/getProducts";
import { getCategoryBySlug } from "../actions/categories/getCategoryBySlug";

import type { Metadata } from "next";
import { redirect } from "next/navigation";
import MainCarrousel from "@/components/MainCarrousel";
import CategorySortPagination from "@/components/categoryPage/CategorySortPagination";
import { ProductCard } from "@/components/ProductCard";
import { Separator } from "@/components/ui/separator";
import { ResizableDemo } from "@/components/ResizableBanner";
import Image from "next/image"

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ c?: string }>;
}): Promise<Metadata> {
  const slug = (await searchParams).c;

  if (!slug) {
    return {
      title: "TechStore - Productos",
    };
  }

  const response = await getCategoryBySlug(slug);

  const category = "data" in response ? response.data : null;

  return {
    title: category
      ? `${category.name} - TechStore`
      : "Categoría no encontrada - TechStore",
    description: category
      ? `Explorá productos de la categoría ${category.name}`
      : "Categoría no encontrada",
  };
}

export default async function CategoryPage(props: { searchParams: Promise<{ c?: string, page?: string, sort?: string }> }) {

  const searchParams = await props.searchParams;
  const categorySlug = searchParams.c;
  const page = searchParams.page ? parseInt(searchParams.page, 10) : 1;
  const sort = searchParams.sort ? searchParams.sort : "name-asc";

  if (!categorySlug) {
    redirect("/search");
  }

  const resultCategory = await getCategoryBySlug(categorySlug);

  if ("error" in resultCategory) {
    return <div className="p-8 text-red-600">Error: {resultCategory.error}</div>;
  }

  const category = resultCategory.data;

  const result = await getProducts({ categoryId: Number(category.id), page, sort, inStock: true });

  if ("error" in result) {
    return <div className="p-8 text-red-600">Error: {result.error}</div>;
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

      <CategorySortPagination categorySlug={category.slug} pagination={result.pagination} currentSort={sort} />

      {/* Lista de productos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {result.data.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <Separator className="my-8" />
      <ResizableDemo />
    </div>
  );
}
