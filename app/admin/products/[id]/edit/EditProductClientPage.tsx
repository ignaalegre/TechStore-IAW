// components/dashboardPage/EditProductClientPage.tsx
"use client";

import { Category, Product } from "@prisma/client";
import { useRouter } from "next/navigation";
import { ProductForm } from "@/components/dashboardPage/ProductForm";
import { updateProduct } from "@/app/actions/products/updateProduct";
import { toast } from "react-hot-toast";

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
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            <h1 className="text-lg font-semibold md:text-2xl">Editar producto</h1>
            <ProductForm product={product} onSubmit={handleSubmit} categories={categories} />
        </main>
    );
}