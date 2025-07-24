// app/admin/products/[id]/edit/page.tsx
import { notFound } from "next/navigation";
import EditProductClientPage from "./EditProductClientPage";
import { getCategories } from "@/app/actions/categories/getCategories";
import { getProductById } from "@/app/actions/products/getProductById";

type Params = Promise<{ id: string }>;

export const metadata = {
  title: "TechStore - Editar producto",
  description: "Editar información de un producto",
};

export default async function EditProductPage(props: { params: Params }) {
  const params = await props.params;
  const { id } = params;
  const res = await getProductById(id);
  const categoriesRes = await getCategories();

  if ("error" in res) {
    return <div className="p-8">Error: {res.error}</div>;
  }

  if ("error" in categoriesRes) {
    return <div className="p-8">Error: {categoriesRes.error}</div>;
  }

  const product = res.data;

  if (!product) {
    notFound();
  }

  return (
    <EditProductClientPage product={product} categories={categoriesRes.data} />
  );
}
