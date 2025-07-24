// app/admin/products/[id]/edit/page.tsx
import { notFound } from "next/navigation";
import EditProductClientPage from "./EditProductClientPage";
import { getCategories } from "@/app/actions/categories/getCategories";
import { getProductById } from "@/app/actions/products/getProductById";
import { ProductImagePreview } from "./ProductImagePreview";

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
    <div className="flex flex-col">
      <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
        <div className="w-full flex-1">
          <h1 className="text-lg font-light font-mono text-muted-foreground md:text-2xl">
            Editar producto.
          </h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
        <EditProductClientPage product={product} categories={categoriesRes.data} />
        <ProductImagePreview product={product} />
      </main>
    </div>
  );
}
