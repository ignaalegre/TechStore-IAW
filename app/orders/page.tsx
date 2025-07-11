import MainCarrousel from "@/components/MainCarrousel";
import { OrdersTable } from "@/components/ordersPage/OrdersTable";
import { ResizableDemo } from "@/components/ResizableBanner";
import { getOrdersByUserId } from "../actions/orders/getOrdersByUserId";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/authOptions";
import { Card, CardContent } from "@/components/ui/card";
import { Package } from "lucide-react";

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
    return (
      <div className="min-h-screen flex items-center justify-center  p-4">
        <Card className="w-full max-w-md bg-accent">
          <CardContent className="flex flex-col items-center justify-center p-8 text-center">
            <div className="mb-6 p-4 bg-gray-200 rounded-full">
              <Package className="h-12 w-12 text-muted-foreground " />
            </div>
            <h1 className="text-2xl font-semibold text-muted-foreground mb-3">
              No hay pedidos disponibles
            </h1>
            <p className="text-muted-foreground leading-relaxed">
              Actualmente no hay pedidos para mostrar. Los nuevos pedidos
              aparecerán aquí cuando estén disponibles.
            </p>
          </CardContent>
        </Card>
      </div>
    );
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
