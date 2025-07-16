
import { formatDistanceToNow } from "date-fns";
import { getNotificationsByUser } from "../actions/notifications/getNotificationsByUserId";
import PushSubscriptionManager from "@/components/notificationsPage/PushSubscriptionManager";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Bell, BellRing, Check, RefreshCw } from "lucide-react";
import NotificationsServerActions from "./NotificationsServerActions";
import { markNotificationAsRead } from "../actions/notifications/markNotificationAsRead";
import toast from "react-hot-toast";
import { markAsRead } from "../actions/notifications/markAsRead";

export const metadata = {
    title: "TechStore - Notificaciones",
    description: "Centro de notificaciones"
}

type Notification = {
    id: number;
    message: string;
    createdAt: Date;
    userId: number;
    read: boolean;
    orderId: number;
};

export default async function NotificationsServer() {
    const response = await getNotificationsByUser();

    if (response.error) {
        return (
            <div className="container mx-auto p-6 max-w-4xl">
                <Card className="border-destructive">
                    <CardHeader>
                        <CardTitle className="text-destructive">
                            Error cargando notificaciones
                        </CardTitle>
                        <CardDescription>{response.error}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form method="get">
                            <Button type="submit" variant="outline">
                                <RefreshCw className="h-4 w-4 mr-2" />
                                Volver a cargar
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const notifications: Notification[] = response.notifications || [];
    const unreadCount = notifications.filter((n) => !n.read).length;

    return (
        <div className="container mx-auto p-6 max-w-4xl">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <Bell className="h-8 w-8" />
                        {unreadCount > 0 && (
                            <Badge
                                variant="destructive"
                                className="absolute bg-gray-500 dark:bg-gray-500 -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
                            >
                                {unreadCount}
                            </Badge>
                        )}
                    </div>
                    <div>
                        <h1 className="text-3xl font-mono font-light text-muted-foreground">
                            Notificaciones
                        </h1>
                        <p className="text-muted-foreground">
                            {unreadCount > 0
                                ? `${unreadCount} notificaciones sin leer`
                                : "Estas al día!"}
                        </p>
                    </div>
                </div>

                <div className="flex gap-2">
                    <form method="get">
                        <Button type="submit" variant="outline" size="sm">
                            <RefreshCw className="h-4 w-4 mr-2" />
                            Recargar
                        </Button>
                    </form>
                </div>
            </div>


            {notifications.length === 0 ? (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                        <Bell className="h-12 w-12 text-muted-foreground mb-4" />
                        <h1 className="text-lg font-semibold mb-2">No hay notificaciones</h1>
                        <p className="text-muted-foreground text-center">
                            ¡Estás al día! Las nuevas notificaciones aparecerán aquí.
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>Actividad Reciente</CardTitle>
                        <CardDescription>Mantente actualizado sobre tu pedido.</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0">
                        <ScrollArea className="h-[600px]">
                            <div className="p-6 space-y-4">
                                {notifications.map((notification, index) => (
                                    <div key={notification.id}>
                                        <div
                                            className={`flex flex-1 items-start gap-4 rounded-lg transition-colors ${!notification.read
                                                ? "bg-blue-50 border border-blue-200 dark:bg-blue-950/20 dark:border-blue-800"
                                                : ""
                                                } p-2`}
                                        >
                                            <div className="flex-shrink-0 mt-1">
                                                {!notification.read ? (
                                                    <BellRing className="h-5 w-5 text-blue-600" />
                                                ) : (
                                                    <Bell className="h-5 w-5 text-muted-foreground" />
                                                )}
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <p
                                                    className={`text-sm ${!notification.read ? "font-medium" : "text-muted-foreground"
                                                        }`}
                                                >
                                                    {notification.message}
                                                </p>

                                                <div className="flex items-center gap-2 mt-2">
                                                    <span className="text-xs text-muted-foreground">
                                                        {formatDistanceToNow(new Date(notification.createdAt), {
                                                            addSuffix: true,
                                                        })}
                                                    </span>

                                                    {notification.orderId > 0 && (
                                                        <Badge variant="secondary" className="text-xs">
                                                            Order #{notification.orderId}
                                                        </Badge>
                                                    )}

                                                    {!notification.read && (
                                                        <Badge variant="default" className="text-xs">
                                                            Nueva!
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                            {!notification.read && (
                                                <form action={markAsRead}>
                                                    <input
                                                        type="hidden"
                                                        name="notificationId"
                                                        value={notification.id}
                                                    />
                                                    <button
                                                        type="submit"
                                                        className="h-8 w-8 p-0 self-start bg-accent rounded flex items-center justify-center"
                                                        aria-label="Marcar como leído"
                                                    >
                                                        <Check className="h-4 w-4 text-white" />
                                                    </button>
                                                </form>
                                            )}
                                        </div>

                                        {index < notifications.length - 1 && <Separator className="my-2" />}
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            )}
            <NotificationsServerActions notifications={notifications} />
            <PushSubscriptionManager />
        </div>
    );
}
