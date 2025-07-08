"use client";

import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/dashboardPage/AdminSideBar";
import { ProductForm } from "@/components/dashboardPage/ProductForm";
import { createProduct } from "@/app/actions/products/createProduct";
import { toast } from "react-hot-toast";
import { Category, Product } from "@prisma/client";

export default function NewProductClientPage({ categories }: { categories: Category[] }) {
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

        const res = await createProduct(formData);

        if ("success" in res) {
            toast.success("Producto creado con éxito");
            router.push("/admin/products");
        } else {
            toast.error(res.error || "Error al crear producto");
            console.log(res.details);
        }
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
                    <ProductForm onSubmit={handleSubmit} categories={categories} />
                </main>
            </div>
        </div>
    );
}