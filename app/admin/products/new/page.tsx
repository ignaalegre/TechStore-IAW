// app/admin/products/[id]/edit/page.tsx
import { getCategories } from "@/app/actions/categories/getCategories";
import NewProductClientPage from "./NewProductClientPage";

export const metadata = {
  title: "TechStore - Agregar producto",
  description: "Agregar producto a la tienda",
};

export default async function NewProductPage() {
  const categoriesRes = await getCategories();

  if ("error" in categoriesRes) {
    return <div className="p-8">Error: {categoriesRes.error}</div>;
  }

  return <NewProductClientPage categories={categoriesRes.data} />;
}
