import { markAllNotificationsAsRead } from "../actions/notifications/markAllNotificationsAsRead";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

type Notification = {
    id: number;
    read: boolean;
};

type Props = {
    notifications: Notification[];
};

export default function NotificationsServerActions({ notifications }: Props) {
    const unreadNotifications = notifications.filter((n) => !n.read);

    if (unreadNotifications.length === 0) return null;

    return (
        <form action={markAllNotificationsAsRead} className="mt-4">
            {unreadNotifications.map((n) => (
                <input
                    key={n.id}
                    type="hidden"
                    name="notificationIds"
                    value={n.id}
                />
            ))}

            <Button type="submit" variant="outline" size="sm">
                <Check className="h-4 w-4 mr-2" />
                Marcar todo como leído
            </Button>
        </form>
    );
}
