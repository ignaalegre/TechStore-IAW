"use client";
import MainCarrousel from "@/components/MainCarrousel";
import { OrdersTable } from "@/components/ordersPage/OrdersTable";
import { ResizableDemo } from "@/components/ResizableBanner";
import { orders } from "@/lib/orders";
// Sample data
const sampleOrders = orders;

export default function OrdersPage() {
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

          <OrdersTable orders={sampleOrders} />
        </div>
      </div>
      <ResizableDemo />
    </div>
  );
}
