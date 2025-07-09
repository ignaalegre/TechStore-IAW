"use client";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateOrderStatus } from "@/app/actions/orders/updateOrderStatus";
import { toast } from "react-hot-toast";
import type { OrderStatus } from "@prisma/client";
import { useState } from "react";
import { createNotification } from "@/app/actions/notifications/createNotification";

export type FullOrder = {
  id: number;
  orderDate: Date;
  totalPrice: number;
  status: "CREATED" | "SUCCESS" | "PENDING" | "FAILED";
  user: {
    id: number;
    name: string;
    surname: string;
    email: string;
  };
  items: {
    product: {
      id: number;
      name: string;
      manufacturer: string;
      model: string;
      description: string;
      price: number;
      image: string;
      categoryId: number;
    };
  }[];
  shipping: {
    id: number;
    address: string;
    phone: string;
    city: string;
    postalCode: string;
    provincia: string;
    shippingMethod: string;
    shippingFee: number;
  };
};

const statusColors: Record<string, string> = {
  CREATED: "bg-yellow-100 text-yellow-800",
  PENDING: "bg-blue-100 text-blue-800",
  SUCCESS: "bg-green-100 text-green-800",
  FAILED: "bg-red-100 text-red-800",
};

type Props = {
  initialOrders: FullOrder[];
  pagination: {
    total: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
};

export default function OrdersPageClient({ initialOrders, pagination }: Props) {
  const [orders, setOrders] = useState(initialOrders);
  const formatDate = (date: Date) => {
    return date.toLocaleString("es-AR", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleOrderStatusChange = async (
    id: string,
    newStatus: OrderStatus
  ) => {
    const result = await updateOrderStatus(id, newStatus);

    if (result?.error) {
      toast.error(`Error al actualizar el estado: ${result.error}`);
      return;
    }

    setOrders((prev) =>
      prev.map((order) =>
        order.id.toString() === id ? { ...order, status: newStatus } : order
      )
    );
    const formData = new FormData();
    formData.append(
      "userId",
      orders.find((order) => order.id.toString() === id)?.user.id.toString() ||
        ""
    );
    formData.append(
      "message",
      `El estado del pedido #${id} ha cambiado a ${newStatus}`
    );
    formData.append("read", "false");
    formData.append("orderId", id);
    createNotification(formData);
    toast.success("Estado del pedido actualizado correctamente");
  };

  // Mobile card component
  const MobileOrderCard = ({ order }: { order: FullOrder }) => (
    <Card className="mb-4">
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div>
            <p className="font-semibold text-lg">#{order.id}</p>
            <p className="text-sm text-muted-foreground">
              {formatDate(order.orderDate)}
            </p>
          </div>
          <Badge className={statusColors[order.status]}>{order.status}</Badge>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm font-medium text-muted-foreground">Cliente</p>
            <p className="font-medium">
              {order.user.name} {order.user.surname}
            </p>
            <p className="text-sm text-muted-foreground">{order.user.email}</p>
            <p className="text-sm text-muted-foreground">
              {order.shipping.phone}
            </p>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground">
              Productos
            </p>
            <div className="space-y-1">
              {order.items.map((product, index) => (
                <p key={index} className="text-sm">
                  {product.product.name}
                </p>
              ))}
            </div>
          </div>

          <div className="flex justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total</p>
              <p className="font-medium">${order.totalPrice.toFixed(2)}</p>
              <p className="text-sm text-muted-foreground">
                Envío: ${order.shipping.shippingFee.toFixed(2)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-muted-foreground">Envío</p>
              <p className="text-sm font-medium">
                {order.shipping.shippingMethod}
              </p>
              <p className="text-sm text-muted-foreground">
                {order.shipping.city}, {order.shipping.provincia}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">
              Gestionar Estado
            </p>
            <Select
              value={order.status}
              onValueChange={(value) => {
                handleOrderStatusChange(
                  order.id.toString(),
                  value as OrderStatus
                );
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="CREATED">Creado</SelectItem>
                <SelectItem value="PENDING">Pendiente</SelectItem>
                <SelectItem value="SUCCESS">Exitoso</SelectItem>
                <SelectItem value="FAILED">Fallido</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
      <Card>
        <CardHeader>
          <CardTitle>Gestión de Pedidos</CardTitle>
          <CardDescription>
            Aquí puedes gestionar los pedidos de los clientes, actualizar su
            estado y ver detalles importantes.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {/* Mobile view - Cards */}
          <div className="block 2xl:hidden p-4">
            {orders.map((order) => (
              <MobileOrderCard key={order.id} order={order} />
            ))}
          </div>

          {/* Desktop view - Table */}
          <div className="hidden 2xl:block">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID del Pedido</TableHead>
                    <TableHead>Cliente</TableHead>
                    <TableHead className="hidden lg:table-cell">
                      Productos
                    </TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead className="hidden xl:table-cell">
                      Fecha
                    </TableHead>
                    <TableHead className="hidden lg:table-cell">
                      Envío
                    </TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Gestionar</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {initialOrders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell className="font-medium">#{order.id}</TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            {order.user.name} {order.user.surname}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.user.email}
                          </p>
                          <p className="text-sm text-muted-foreground md:hidden lg:block">
                            {order.shipping.phone}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        <div className="space-y-1">
                          {order.items.slice(0, 2).map((product, index) => (
                            <p key={index} className="text-sm">
                              {product.product.name}
                            </p>
                          ))}
                          {order.items.length > 2 && (
                            <p className="text-xs text-muted-foreground">
                              +{order.items.length - 2} más
                            </p>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div>
                          <p className="font-medium">
                            ${order.totalPrice.toFixed(2)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Envío: ${order.shipping.shippingFee.toFixed(2)}
                          </p>
                        </div>
                      </TableCell>
                      <TableCell className="hidden xl:table-cell">
                        <p className="text-sm">{formatDate(order.orderDate)}</p>
                      </TableCell>
                      <TableCell className="hidden lg:table-cell">
                        <div>
                          <p className="text-sm font-medium">
                            {order.shipping.shippingMethod}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {order.shipping.city}, {order.shipping.provincia}
                          </p>
                          <p className="text-sm text-muted-foreground hidden xl:block">
                            {order.shipping.address},{" "}
                            {order.shipping.postalCode}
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
                          onValueChange={(value) =>
                            handleOrderStatusChange(
                              order.id.toString(),
                              value as OrderStatus
                            )
                          }
                        >
                          <SelectTrigger className="w-[100px] md:w-[130px]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="CREATED">Creado</SelectItem>
                            <SelectItem value="PENDING">Pendiente</SelectItem>
                            <SelectItem value="SUCCESS">Recibido</SelectItem>
                            <SelectItem value="FAILED">Cancelado</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
