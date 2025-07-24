// components/dashboardPage/EditProductClientPage.tsx
"use client";

import { Category, Product } from "@prisma/client";
import { useRouter } from "next/navigation";
import { ProductForm } from "@/components/dashboardPage/ProductForm";
import { updateProduct } from "@/app/actions/products/updateProduct";
import { toast } from "react-hot-toast";
import { ProductImagePreview } from "./ProductImagePreview";

export default function EditProductClientPage({ product, categories }: { product: Product, categories: Category[] }) {
    const router = useRouter();

    const handleSubmit = async (data: Omit<Product, "id">) => {
        const formData = new FormData();
        formData.set("name", data.name);
        formData.set("manufacturer", data.manufacturer);
        formData.set("model", data.model);
        formData.set("description", data.description);
        formData.set("price", data.price.toString());
        formData.set("image", data.image);
        formData.set("categoryId", data.categoryId.toString());

        const res = await updateProduct(product.id, formData);

        if ("success" in res) {
            toast.success("Producto actualizado con éxito");
            router.push("/admin/products");
        } else {
            toast.error(res.error || "Error al actualizar el producto");
        }
    };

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
                <ProductForm product={product} onSubmit={handleSubmit} categories={categories} />
                <ProductImagePreview product={product} />
            </main>
        </div>
    );
}