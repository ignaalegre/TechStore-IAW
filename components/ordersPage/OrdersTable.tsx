"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronRight,
  Package,
  Truck,
  MapPin,
  User,
  Phone,
  Mail,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";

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
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set());

  const toggleRow = (orderId: number) => {
    const newExpandedRows = new Set(expandedRows);
    if (newExpandedRows.has(orderId)) {
      newExpandedRows.delete(orderId);
    } else {
      newExpandedRows.add(orderId);
    }
    setExpandedRows(newExpandedRows);
  };

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "CREATED":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      case "PENDING":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100";
      case "SUCCESS":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "FAILED":
        return "bg-red-100 text-red-800 hover:bg-red-100";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount);
  };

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
              <React.Fragment key={order.id}>
                <TableRow
                  key={order.id}
                  className="cursor-pointer hover:bg-muted/50"
                  onClick={() => toggleRow(order.id)}
                >
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0"
                      aria-label={
                        expandedRows.has(order.id)
                          ? "Ocultar detalles de la orden"
                          : "Mostrar detalles de la orden"
                      }
                    >
                      {expandedRows.has(order.id) ? (
                        <ChevronDown className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </Button>
                  </TableCell>
                  <TableCell className="font-medium">#{order.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">
                        {order.user.name} {order.user.surname}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {order.user.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    {formatDate(order.createdAt.toString())}
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(order.status)}>
                      {order.status.charAt(0).toUpperCase() +
                        order.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(order.totalPrice)}
                  </TableCell>
                </TableRow>
                {expandedRows.has(order.id) && (
                  <TableRow>
                    <TableCell colSpan={6} className="p-0">
                      <div className="border-t bg-muted/20 p-6">
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                          {/* Customer Information */}
                          <Card>
                            <CardHeader className="pb-3">
                              <CardTitle className="flex items-center gap-2 text-base">
                                <User className="h-4 w-4" />
                                Información del Cliente
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <div className="flex items-center gap-2 text-sm">
                                <Mail className="h-3 w-3 text-muted-foreground" />
                                <span>{order.user.email}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Phone className="h-3 w-3 text-muted-foreground" />
                                <span>{order.shipping.phone}</span>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Shipping Information */}
                          <Card>
                            <CardHeader className="pb-3">
                              <CardTitle className="flex items-center gap-2 text-base">
                                <MapPin className="h-4 w-4" />
                                Datos de Envío
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <div className="text-sm">
                                <div>{order.shipping.address}</div>
                                <div>
                                  {order.shipping.city},{" "}
                                  {order.shipping.provincia}{" "}
                                  {order.shipping.postalCode}
                                </div>
                              </div>
                              <Separator />
                              <div className="flex items-center gap-2 text-sm">
                                <Truck className="h-3 w-3 text-muted-foreground" />
                                <span>{order.shipping.shippingMethod}</span>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                Costo de envio:{" "}
                                {formatCurrency(order.shipping.shippingFee)}
                              </div>
                            </CardContent>
                          </Card>

                          {/* Order Summary */}
                          <Card>
                            <CardHeader className="pb-3">
                              <CardTitle className="flex items-center gap-2 text-base">
                                <Package className="h-4 w-4" />
                                Resumen del Pedido
                              </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-2">
                              <div className="text-sm">
                                <div className="flex justify-between">
                                  <span>
                                    <span>
                                      Productos ({order.items.length})
                                    </span>
                                  </span>
                                  <span>
                                    {formatCurrency(
                                      order.items.reduce(
                                        (acc, item) =>
                                          acc +
                                          item.product.price * item.quantity,
                                        0
                                      ) +
                                        (order.totalPrice > PRECIO_ENVIO_GRATIS
                                          ? 0
                                          : order.shipping.shippingFee)
                                    )}
                                  </span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Envio</span>
                                  <span>
                                    {order.totalPrice > PRECIO_ENVIO_GRATIS ? (
                                      <>
                                        <span className="line-through mr-1">
                                          {formatCurrency(
                                            order.shipping.shippingFee
                                          )}
                                        </span>
                                        {formatCurrency(0)}
                                      </>
                                    ) : (
                                      formatCurrency(order.shipping.shippingFee)
                                    )}
                                  </span>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-medium">
                                  <span>Total</span>
                                  <span>
                                    {formatCurrency(order.totalPrice)}
                                  </span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Products List */}
                        <Card className="mt-6">
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base">
                              Products
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-3">
                              {order.items.map((item) => (
                                <div
                                  key={item.product.id}
                                  className="flex items-center justify-between"
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center">
                                      <Package className="h-4 w-4 text-muted-foreground" />
                                    </div>
                                    <div>
                                      <div className="font-medium text-sm">
                                        {item.product.name}
                                      </div>
                                      <div className="text-sm text-muted-foreground">
                                        Cantidad: {item.quantity}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </React.Fragment>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
