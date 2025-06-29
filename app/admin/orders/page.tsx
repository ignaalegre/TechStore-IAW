"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboardPage/AdminSideBar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { orders as mockOrders } from "@/lib/orders";
import type { Order } from "@/lib/orders";
import { toast } from "react-hot-toast";

const statusColors = {
  Pendiente: "bg-yellow-100 text-yellow-800",
  Enviado: "bg-blue-100 text-blue-800",
  Recibido: "bg-green-100 text-green-800",
  Cancelado: "bg-red-100 text-red-800",
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(mockOrders);

  const handleStatusChange = (orderId: number, newStatus: Order["status"]) => {
    setOrders(
      orders.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    toast.success(
      `El estado del pedido #${orderId} se actualizo a  ${newStatus}`
    );
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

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
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          <Card>
            <CardHeader>
              <CardTitle>Gestion de Pedidos</CardTitle>
              <CardDescription>
                Aqui puedes gestionar los pedidos de los clientes, actualizar su
                estado y ver detalles importantes.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID del Pedido</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead>Productos</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Envio</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Gestionar</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">#{order.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {order.name} {order.surname}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.email}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.phone}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="space-y-1">
                          {order.product.map((product, index) => (
                            <p key={index} className="text-sm">
                              {product.name}
                            </p>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            ${order.totalPrice.toFixed(2)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Envio: ${order.shippingFee.toFixed(2)}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm">{formatDate(order.orderDate)}</p>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm font-medium">
                            {order.shippingMethod}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.city}, {order.provincia}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.postalCode}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[order.status]}>
                          {order.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select
                          value={order.status}
                          onValueChange={(value: Order["status"]) =>
                            handleStatusChange(order.id, value)
                          }
                        >
                          <SelectTrigger className="w-[130px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pendiente">Pendiente</SelectItem>
                            <SelectItem value="Enviado">Enviado</SelectItem>
                            <SelectItem value="Recibido">Recibido</SelectItem>
                            <SelectItem value="Cancelado">Cancelado</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
