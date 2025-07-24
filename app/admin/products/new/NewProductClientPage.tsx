"use client";

import { useRouter } from "next/navigation";
import { ProductForm } from "@/components/dashboardPage/ProductForm";
import { createProduct } from "@/app/actions/products/createProduct";
import { toast } from "react-hot-toast";
import { Category, Product } from "@prisma/client";

export default function NewProductClientPage({
  categories,
}: {
  categories: Category[];
}) {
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

  return (<ProductForm onSubmit={handleSubmit} categories={categories} />);
}
