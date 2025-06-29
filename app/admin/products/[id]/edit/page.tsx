"use client";

import { use } from "react";
import { Sidebar } from "@/components/dashboardPage/AdminSideBar";
import { ProductForm } from "@/components/dashboardPage/ProductForm";
import { products as mockProducts } from "@/lib/products";
import type { Product } from "@/lib/products";
import { notFound } from "next/navigation";

export default function EditProductPage({
  params,
}: {
  params: { id: string };
}) {
  const { id } = params;
  const product = mockProducts.find((p) => p.id === Number.parseInt(id));

  if (!product) {
    notFound();
  }

  const handleSubmit = (productData: Product | Omit<Product, "id">) => {
    // In a real app, this would make an API call
    console.log("Actualizando producto:", productData);
  };

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="w-full flex-1">
            <h1 className="text-lg font-semibold md:text-2xl">
              Editar producto
            </h1>
          </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          <ProductForm product={product} onSubmit={handleSubmit} />
        </main>
      </div>
    </div>
  );
}
