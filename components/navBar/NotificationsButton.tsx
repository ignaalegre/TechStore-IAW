"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "../ui/button";
import { Bell, BellOff } from "lucide-react";

import { haveNonReadNotifications } from "@/app/actions/notifications/haveNonReadNotifications";

export function NotificationButtonDesktop() {
  const [count, setCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    async function fetchCount() {
      const response = await haveNonReadNotifications();

      if (!response.error && typeof response.count === "number") {
        setCount(response.count);
      } else {
        setCount(0);
      }
    }

    fetchCount();
  }, []);

  const hasNotifications = count > 0;

  return (
    <div className="relative inline-flex items-center ">
      <Button variant="ghost" onClick={() => router.push("/notifications")} aria-label="Ver notificaciones">
        {hasNotifications ? (
          <Bell className="text-sky-500 dark:text-sky-700 w-5 h-5 " />
        ) : (
          <BellOff className="text-muted-foreground w-5 h-5" />
        )}
      </Button>
      {hasNotifications && (
        <span className="absolute top-0 right-0 -mt-1 -mr-1 bg-gray-400 dark:bg-accent text-white text-xs font-bold px-2 py-0.5 rounded-full">
          {count}
        </span>
      )}
    </div>
  );
}

export function NotificationButtonMobile() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    async function fetchCount() {
      const response = await haveNonReadNotifications();

      if (!response.error && typeof response.count === "number") {
        setCount(response.count);
      } else {
        setCount(0);
      }
    }

    fetchCount();
  }, []);

  const hasNotifications = count > 0;

  return (
    <Button
      variant="ghost"
      className="flex items-center gap-3 justify-start text-muted-foreground text-lg font-light font-mono"
      asChild
    >
      <Link href="/notifications" className="flex items-center gap-2">
        {hasNotifications ? (
          <Bell className="text-sky-500 dark:text-sky-700 w-5 h-5" />
        ) : (
          <BellOff className="text-muted-foreground w-5 h-5" />
        )}
        <span>Notificaciones</span>
        {hasNotifications && (
          <span className="bg-gray-400 dark:bg-accent text-white text-xs font-bold px-2 py-0.5 rounded-full">
            {count}
          </span>
        )}
      </Link>
    </Button>
  );
}
