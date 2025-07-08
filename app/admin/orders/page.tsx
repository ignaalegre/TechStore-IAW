import { getOrders } from "@/app/actions/orders/getOrders";
import OrdersPageClient from "./OrdersPage";

export default async function OrdersPage({ searchParams }: { searchParams: { page?: string } }) {
  const currentPage = parseInt((await searchParams).page || "1", 10);

  const result = await getOrders({
    page: currentPage,
    pageSize: 1,
    sortBy: "orderDate",
    sortOrder: "desc",
  });

  if ("error" in result) {
    return <div>Error: {result.error}</div>;
  }

  return (
    <OrdersPageClient
      initialOrders={result.data}
      pagination={result.pagination}
    />
  );
}