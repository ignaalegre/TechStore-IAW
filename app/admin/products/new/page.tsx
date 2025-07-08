// app/admin/products/[id]/edit/page.tsx
import { getCategories } from "@/app/actions/categories/getCategories";
import NewProductClientPage from "./NewProductClientPage";

export default async function NewProductPage() {
  const categoriesRes = await getCategories();
  console.log(categoriesRes);

  if ("error" in categoriesRes) {
    return <div className="p-8">Error: {categoriesRes.error}</div>;
  }

  return <NewProductClientPage categories={categoriesRes.data} />;
}
