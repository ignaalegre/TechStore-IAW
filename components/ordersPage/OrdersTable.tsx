
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import React from "react";
import { Order, OrderItem, Product, ShippingDetails } from "@prisma/client";
import OrdersTableRow from "./OrdersTableRow";

type FullOrder = Order & {
  items: (OrderItem & {
    product: Product;
  })[];
  user: {
    id: number;
    name: string;
    surname: string;
    email: string;
  };
  shipping: ShippingDetails;
};

interface OrdersTableProps {
  orders: FullOrder[];
}

export function OrdersTable({ orders }: OrdersTableProps) {
  return (
    <div className="space-y-4 bg-gray-50 dark:bg-slate-900 p-4 rounded-lg">
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]"></TableHead>
              <TableHead className="w-[100px]">Número de Orden</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead className="hidden md:table-cell">Fecha</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Total</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orders.map((order) => (
              <OrdersTableRow key={order.id} order={order} />
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
