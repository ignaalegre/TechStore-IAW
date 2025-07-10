
import MainCarrousel from "@/components/MainCarrousel";
import { OrdersTable } from "@/components/ordersPage/OrdersTable";
import { ResizableDemo } from "@/components/ResizableBanner";
import { getOrdersByUserId } from "../actions/orders/getOrdersByUserId";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";

export const metadata = {
  title: "TechStore - Mis Pedidos",
  description: "Pedidos realizados",
};
export default async function OrdersPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user?.id) {
    return <p>Debes iniciar sesión para ver tus pedidos.</p>;
  }

  const userId = session.user.id;

  const orders = await getOrdersByUserId(userId.toString());

  if (!orders.data) {
    return <p>No hay pedidos disponibles.</p>; // o manejar error como prefieras
  }

  return (
    <div className="max-w w-full mx-auto">
      <MainCarrousel />
      <div className="container mx-auto py-6 px-4 border-t-2 border-b-2 border-gray-200 dark:border-gray-700 mt-4 mb-4">
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-light font-mono tracking-tight dark:text-white">
              Mis Pedidos
            </h1>
            <p className="text-muted-foreground">
              Gestionar y visualizar tus pedidos realizados en la tienda.
            </p>
          </div>

          <OrdersTable orders={orders.data} />
        </div>
      </div>
      <ResizableDemo />
    </div>
  );
}
