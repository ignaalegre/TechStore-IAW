import { Sidebar } from "@/components/dashboardPage/AdminSideBar";
import {
    Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
    Card, CardContent, CardDescription, CardHeader, CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export type FullOrder = {
    id: number;
    orderDate: Date;
    totalPrice: number;
    status: 'CREATED' | 'SUCCESS' | 'PENDING' | 'FAILED';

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
    Pendiente: "bg-yellow-100 text-yellow-800",
    Enviado: "bg-blue-100 text-blue-800",
    Recibido: "bg-green-100 text-green-800",
    Cancelado: "bg-red-100 text-red-800",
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

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleString("es-AR", {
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
                    <h1 className="text-lg font-light font-mono text-muted-foreground md:text-2xl">
                        Pedidos
                    </h1>
                </header>
                <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Gestión de Pedidos</CardTitle>
                            <CardDescription>
                                Aquí puedes ver el historial de pedidos con todos sus detalles.
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>ID</TableHead>
                                        <TableHead>Cliente</TableHead>
                                        <TableHead>Productos</TableHead>
                                        <TableHead>Total</TableHead>
                                        <TableHead>Fecha</TableHead>
                                        <TableHead>Envío</TableHead>
                                        <TableHead>Estado</TableHead>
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
                                                    <p className="text-sm text-muted-foreground">{order.user.email}</p>
                                                    <p className="text-sm text-muted-foreground">{order.shipping.phone}</p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div className="space-y-1">
                                                    {order.items.map((item, i) => (
                                                        <p key={i} className="text-sm">{item.product.name}</p>
                                                    ))}
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <div>
                                                    <p className="font-medium">${order.totalPrice.toFixed(2)}</p>
                                                    <p className="text-sm text-muted-foreground">Envío: ${order.shipping.shippingFee.toFixed(2)}</p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <p className="text-sm">{formatDate(String(order.orderDate))}</p>
                                            </TableCell>
                                            <TableCell>
                                                <div>
                                                    <p className="text-sm font-medium">{order.shipping.shippingMethod}</p>
                                                    <p className="text-sm text-muted-foreground">
                                                        {order.shipping.city}, {order.shipping.provincia}
                                                    </p>
                                                    <p className="text-sm text-muted-foreground">{order.shipping.postalCode}</p>
                                                </div>
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={statusColors[order.status] || "bg-gray-200"}>
                                                    {order.status}
                                                </Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>

                            {/* Paginación */}
                            <div className="flex items-center justify-between px-4 py-6">
                                <Button
                                    variant="outline"
                                    disabled={pagination.currentPage === 1}
                                >
                                    <Link href={`/admin/orders?page=${pagination.currentPage - 1}`}>
                                        Anterior
                                    </Link>
                                </Button>
                                <span className="text-muted-foreground text-sm">
                                    Página {pagination.currentPage} de {pagination.totalPages}
                                </span>
                                <Button
                                    variant="outline"
                                    disabled={pagination.currentPage === pagination.totalPages}
                                >
                                    <Link href={`/admin/orders?page=${pagination.currentPage + 1}`}>
                                        Siguiente
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </main>
            </div>
        </div>
    );
}
