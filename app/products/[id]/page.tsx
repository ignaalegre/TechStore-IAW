import { getProductById } from "@/app/actions/getProductById";
import { notFound } from "next/navigation";
import ProductDetailClient from "../../../components/productPage/ProductDetailClient";
import { products } from "@/lib/products";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const result = await getProductById((await params).id);
  const productResult = products[parseInt((await params).id, 10)]; //Hardcoded for demo purposes
  /*if ('error' in result) {
        return notFound(); // Muestra automáticamente la página 404
    }*/

  return <ProductDetailClient product={productResult} />;
}
