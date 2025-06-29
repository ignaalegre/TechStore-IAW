"use client";

import { Sidebar } from "@/components/dashboardPage/AdminSideBar";
import { ProductForm } from "@/components/dashboardPage/ProductForm";
import type { Product } from "@/lib/products";

export default function NewProductPage() {
  const handleSubmit = (productData: Omit<Product, "id">) => {
    // In a real app, this would make an API call
    console.log("Creating product:", productData);
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="w-full flex-1">
            <h1 className="text-lg font-light font-mono text-muted-foreground md:text-2xl">
              Agregar nuevo producto.
            </h1>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          <ProductForm onSubmit={handleSubmit} />
        </main>
      </div>
    </div>
  );
}
