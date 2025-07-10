// app/admin/products/[id]/edit/page.tsx
import { notFound } from "next/navigation";
import { Sidebar } from "@/components/dashboardPage/AdminSideBar";
import EditProductClientPage from "./EditProductClientPage";
import { getAllProducts } from "@/app/actions/products/getAllProducts";
import { getCategories } from "@/app/actions/categories/getCategories";

type Params = Promise<{ id: string }>;

export default async function EditProductPage(props: { params: Params }) {
  const params = await props.params;
  const { id } = params;
  const res = await getAllProducts();
  const categoriesRes = await getCategories();

  if ("error" in res) {
    return <div className="p-8">Error: {res.error}</div>;
  }

  if ("error" in categoriesRes) {
    return <div className="p-8">Error: {categoriesRes.error}</div>;
  }
  const products = "data" in res ? res.data : [];
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) {
    notFound();
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar />
      <EditProductClientPage product={product} categories={categoriesRes.data} />
    </div>
  );
}
