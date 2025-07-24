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

  return (
    <div className="flex flex-col">
      <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
        <div className="w-full flex-1">
          <h1 className="text-lg font-light font-mono text-muted-foreground md:text-2xl">
            Agregar nuevo producto.
          </h1>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
        <NewProductClientPage categories={categoriesRes.data} />
      </main>
    </div>
  );
}
