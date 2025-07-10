import { getCategories } from "@/app/actions/categories/getCategories";
import ProductsPageClient from "./ProductsPageClient";
import { getAllProducts } from "@/app/actions/products/getAllProducts";

export const metadata = {
  title: "TechStore - Manejar Productos",
  description: "Panel de control de productos"
}
export default async function ProductsPage() {
  const categoriesRes = await getCategories();
  const productsRes = await getAllProducts();

  if ("error" in categoriesRes) {
    return <div className="p-8">Error: {categoriesRes.error}</div>;
  }

  if ("error" in productsRes) {
    return <div className="p-8">Error: {productsRes.error}</div>;
  }

  const categories = "data" in categoriesRes ? categoriesRes.data : [];
  const products = "data" in productsRes ? productsRes.data : [];

  return <ProductsPageClient categories={categories} products={products} />;
}
