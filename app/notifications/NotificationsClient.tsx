"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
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
import { formatDistanceToNow } from "date-fns";
import { getNotificationsByUser } from "../actions/notifications/getNotificationsByUserId";
import { markNotificationAsRead } from "../actions/notifications/markNotificationAsRead";
import { toast } from "react-hot-toast";
import PushSubscriptionManager from "@/components/notificationsPage/PushSubscriptionManager";

type Notification = {
  id: number;
  message: string;
  createdAt: Date;
  userId: number;
  read: boolean;
  orderId: number;
};

export default function NotificationsClient() {
  const router = useRouter();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadNotifications();
  }, []);

  const loadNotifications = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await getNotificationsByUser();
      if (response.error) {
        setError(response.error);
      } else {
        setNotifications(response.notifications || []);
      }
    } catch (err) {
      setError("Error al cargar las notificaciones");
    } finally {
      setLoading(false);
    }
  };

  const markAllAsRead = async () => {
    const unreadNotifications = notifications.filter((n) => !n.read);

    await Promise.all(
      unreadNotifications.map(async (notification) => {
        const formData = new FormData();
        formData.append("notificationId", notification.id.toString());

        await markNotificationAsRead(formData);
      })
    );

    setNotifications((prev) =>
      prev.map((notification) => ({ ...notification, read: true }))
    );
    toast.success("Todas las notificaciones marcadas como leídas");
  };

  const markAsRead = async (notificationId: number) => {
    try {
      const formData = new FormData();
      formData.append("notificationId", notificationId.toString());

      await markNotificationAsRead(formData);

      setNotifications((prev) =>
        prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error("Error al marcar la notificación como leída:", err);
      toast.error("Error al marcar la notificación como leída:");
    }
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (loading) {
    return (
      <div className="container mx-auto p-6 max-w-4xl">
        <div className="flex items-center justify-center min-h-[400px]">
          <RefreshCw className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-6 max-w-4xl">
        <Card className="border-destructive">
          <CardHeader>
            <CardTitle className="text-destructive">
              Error cargando notificaciones
            </CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={loadNotifications} variant="outline">
              <RefreshCw className="h-4 w-4 mr-2" />
              Volver a cargar
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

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
          <Button onClick={loadNotifications} variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Recargar
          </Button>
          {unreadCount > 0 && (
            <Button onClick={markAllAsRead} variant="outline" size="sm">
              <Check className="h-4 w-4 mr-2" />
              Marcar todo como leído.
            </Button>
          )}
        </div>
      </div>

      {notifications.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Bell className="h-12 w-12 text-muted-foreground mb-4" />
            <h1 className="text-lg font-semibold mb-2">
              No hay notificaciones
            </h1>
            <p className="text-muted-foreground text-center">
              ¡Estás al día! Las nuevas notificaciones aparecerán aquí.
            </p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Actividad Reciente</CardTitle>
            <CardDescription>
              Mantente actualizado sobre tu pedido.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[600px]">
              <div className="p-6 space-y-4">
                {notifications.map((notification, index) => (
                  <div key={notification.id}>
                    <div className="flex items-start gap-4 p-4 rounded-lg transition-colors group hover:bg-muted/50">
                      <div
                        onClick={() =>
                          notification.orderId > 0 &&
                          router.push(`/orders/${notification.orderId}`)
                        }
                        className={`flex flex-1 items-start gap-4 rounded-lg transition-colors ${!notification.read
                          ? "bg-blue-50 border border-blue-200 dark:bg-blue-950/20 dark:border-blue-800"
                          : ""
                          } cursor-pointer p-2`}
                        role="button"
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
                            className={`text-sm ${!notification.read
                              ? "font-medium"
                              : "text-muted-foreground"
                              }`}
                          >
                            {notification.message}
                          </p>

                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs text-muted-foreground">
                              {formatDistanceToNow(notification.createdAt, {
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
                      </div>

                      {!notification.read && (
                        <Button
                          onClick={(e) => {
                            e.stopPropagation();
                            markAsRead(notification.id);
                          }}
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0 self-start bg-accent"
                        >
                          <Check className="h-4 w-4" />
                          <span className="sr-only">Marcar como leido</span>
                        </Button>
                      )}
                    </div>

                    {index < notifications.length - 1 && (
                      <Separator className="my-2" />
                    )}
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
      <PushSubscriptionManager />
    </div>
  );
}
