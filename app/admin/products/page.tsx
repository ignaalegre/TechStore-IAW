import { getCategories } from "@/app/actions/categories/getCategories";
import ProductsPageClient from "./ProductsPageClient";
import { getAllProducts } from "@/app/actions/products/getAllProducts";
import { Sidebar } from "@/components/dashboardPage/AdminSideBar";

export const metadata = {
  title: "TechStore - Manejar Productos",
  description: "Panel de control de productos",
};
export default async function ProductsPage() {
  const [categoriesRes, productsRes] = await Promise.all([
    getCategories(),
    getAllProducts(),
  ]);

  if ("error" in categoriesRes) {
    return <div className="p-8">Error: {categoriesRes.error}</div>;
  }

  if ("error" in productsRes) {
    return <div className="p-8">Error: {productsRes.error}</div>;
  }

  const categories = "data" in categoriesRes ? categoriesRes.data : [];
  const products = "data" in productsRes ? productsRes.data : [];

  if (categories.length === 0 || products.length === 0) {
    return <div className="p-8">No hay datos disponibles</div>;
  }

  return <ProductsPageClient categories={categories} products={products} />;
}
