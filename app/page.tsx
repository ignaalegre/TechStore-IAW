// app/page.tsx (o donde esté tu HomePage)
import HomeClient from "../components/homePage/HomeClient";
import { getCategories } from "./actions/categories/getCategories";
import { getProducts } from "./actions/products/getProducts";

export const metadata = {
  title: "TechStore",
  description: "Página principal",
};

export default async function HomePage() {
  const productsRes = await getProducts({ page: 1, pageSize: 10, inStock: true }); // Trae 10 productos
  const categoriesRes = await getCategories();

  if ("error" in productsRes) {
    return <div className="p-8">Error: {productsRes.error}</div>;
  }

  if ("error" in categoriesRes) {
    return <div className="p-8">Error: {categoriesRes.error}</div>;
  }

  return (
    <HomeClient products={productsRes.data} categories={categoriesRes.data} />
  );
}
