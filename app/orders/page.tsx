
import { getOrdersByUserId } from "../actions/orders/getOrdersByUserId";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import { Package } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { OrdersTable } from "@/components/ordersPage/OrdersTable";
import MainCarrousel from "@/components/MainCarrousel";
import { ResizableDemo } from "@/components/ResizableBanner";

export const metadata = {
  title: "TechStore - Mis Pedidos",
  description: "Pedidos realizados",
};

type Props = {
  searchParams: Promise<{
    page?: string;
  }>;
};

export default async function OrdersPage({ searchParams }: Props) {
  const params = await searchParams;
  const page = parseInt(params.page || "1", 10);
  const limit = 5;
  const { data: orders, pagination } = await getOrdersByUserId(page, limit);

  if (!orders || orders.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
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

  const buildPageUrl = (p: number) => `/orders?page=${p}`;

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
          <OrdersTable orders={orders} />
        </div>

        {/* PAGINACIÓN */}
        <Pagination className="mt-8">
          <PaginationContent>
            <PaginationItem>
              {page > 1 && (
                <PaginationPrevious href={buildPageUrl(page - 1)} />
              )}
            </PaginationItem>
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((n) => (
              <PaginationItem key={n}>
                <PaginationLink
                  href={buildPageUrl(n)}
                  isActive={page === n}
                >
                  {n}
                </PaginationLink>
              </PaginationItem>
            ))}
            <PaginationItem>
              {page < pagination.totalPages && (
                <PaginationNext href={buildPageUrl(page + 1)} />
              )}
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
      <ResizableDemo />
    </div>
  );
}

