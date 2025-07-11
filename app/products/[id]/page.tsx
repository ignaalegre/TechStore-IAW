import { getProductById } from "@/app/actions/products/getProductById";
import { notFound } from "next/navigation";
import ProductDetailClient from "../../../components/productPage/ProductDetailClient";
import { Metadata } from "next";


export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const id = (await params).id;
  const result = await getProductById(id);

  if ("error" in result) {
    return {
      title: "Producto no encontrado",
      description: "Este producto no existe o fue eliminado.",
    };
  }

  const product = result.data;

  return {
    title: `${product.name} - ${product.manufacturer}`,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const result = await getProductById((await params).id);

  if ('error' in result) {
    return notFound(); // Muestra automáticamente la página 404
  }

  return <ProductDetailClient product={result.data} />;
}
