import { Order, OrderItem, Product, ShippingDetails } from "@prisma/client";
import { TableCell, TableRow } from "../ui/table";
import { PRECIO_ENVIO_GRATIS } from "@/lib/shippingUtils";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Mail, MapPin, Package, Phone, Truck, User } from "lucide-react";
import { Separator } from "../ui/separator";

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

export default function ExpandedRow({ order }: { order: FullOrder }) {
    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(amount);
    };

    return (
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
    )
}