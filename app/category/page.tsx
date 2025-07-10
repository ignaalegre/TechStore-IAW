import { getProducts } from "@/app/actions/products/getProducts";
import CategoryClient from "../../components/categoryPage/CategoryClient";
import { getCategoryBySlug } from "../actions/categories/getCategoryBySlug";

import type { Metadata } from "next";
import { redirect } from "next/navigation";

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

export default async function CategoryPage(props: { searchParams: Promise<{ c?: string, page?: string }> }) {

  const searchParams = await props.searchParams;
  const categorySlug = searchParams.c;
  const page = searchParams.page ? parseInt(searchParams.page, 10) : 1;

  if (!categorySlug) {
    redirect("/products?page=1");
  }

  const resultCategory = await getCategoryBySlug(categorySlug);

  if ("error" in resultCategory) {
    return <div className="p-8 text-red-600">Error: {resultCategory.error}</div>;
  }

  const category = resultCategory.data;

  const result = await getProducts({ categoryId: Number(category.id), page });

  if ("error" in result) {
    return <div className="p-8 text-red-600">Error: {result.error}</div>;
  }

  return (
    <CategoryClient
      products={result.data}
      pagination={result.pagination}
      category={
        {
          id: Number(category.id),
          name: category.name,
          slug: category.slug,
          image: category.image
        }
      }
    />
  );
}
