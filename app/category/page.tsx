import { getProducts } from "@/app/actions/products/getProducts";
import CategoryClient from "../../components/categoryPage/CategoryClient";
import { getCategoryBySlug } from "../actions/categories/getCategoryBySlug";

export default async function CategoryPage({
  searchParams,
}: {
  searchParams: Record<string, string>;
}) {
  const categorySlug = (await searchParams).c;
  const page = (await searchParams).page ? parseInt((await searchParams).page, 10) : 1;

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
