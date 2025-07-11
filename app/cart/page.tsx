// app/cart/page.tsx
import { getCart } from "@/app/actions/cart/getCart";
import CartServerPage from "../../components/cartPage/CartServerPage";

export const metadata = {
  title: "TechStore - Carrito",
  description: "Carrito de compras"
}

export default async function CartPage() {
  const result = await getCart();

  if ("error" in result) {
    return <div className="p-8 text-center text-red-500">{result.error}</div>;
  }

  return <CartServerPage cart={result.data} />;
}

