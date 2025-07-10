import ProductsClient from "./ProductsClient";
import { getProducts } from "../actions/products/getProducts";

interface SearchParams {
  searchParams: Promise<{
    page: string;
  }>
}

export const metadata = {
  title: "TechStore - Productos",
  description: "Página de productos",
};

export default async function ProductsPage({ searchParams }: SearchParams) {
  const page = (await searchParams).page ? parseInt((await searchParams).page, 10) : 1;

  const result = await getProducts({ page, pageSize: 6 }); // 6 productos por página

  if ("error" in result) {
    return <div className="p-8">Error: {result.error}</div>;
  }

  return (
    <ProductsClient
      products={result.data}
      pagination={result.pagination}
    />
  );
}
