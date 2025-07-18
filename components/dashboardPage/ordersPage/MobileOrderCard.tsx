import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { OrderSelectMobile } from "./OrderSelectMobile";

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

export default function MobileOrderCard({ order }: { order: FullOrder }) {
    const formatDate = (date: Date) => {
        return date.toLocaleString("es-AR", {
            year: "numeric",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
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
                        <Select>
                            <OrderSelectMobile order={order} />
                        </Select>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}