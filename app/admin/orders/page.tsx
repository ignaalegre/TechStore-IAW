import { getOrders } from "@/app/actions/orders/getOrders";
import OrdersPageClient from "../../../components/dashboardPage/ordersPage/OrdersPage";
import { Sidebar } from "@/components/dashboardPage/AdminSideBar";

export const metadata = {
  title: "TechStore - Manejar Pedidos",
  description: "Panel de control de pedidos"
}

type Params = Promise<{ page?: string }>

export default async function OrdersPage(props: { searchParams: Params }) {
  const searchParams = await props.searchParams;
  const currentPage = parseInt(searchParams.page || "1", 10);

  const result = await getOrders({
    page: currentPage,
    pageSize: 5,
    sortBy: "orderDate",
    sortOrder: "desc",
  });


  if ("error" in result) {
    return <div>Error: {result.error}</div>;
  }

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <Sidebar />
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="w-full flex-1">
            <h1 className="text-lg font-light font-mono text-muted-foreground md:text-2xl">
              Pedidos
            </h1>
          </div>
        </header>
        <OrdersPageClient
          initialOrders={result.data}
          pagination={result.pagination}
        />
      </div>
    </div>
  );
}
