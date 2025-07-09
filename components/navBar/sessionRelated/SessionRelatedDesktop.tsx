"use client";
import { CartClientPart } from "@/components/CartClientPart";
import { Button } from "@/components/ui/button";
import { HomeIcon, LogIn } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { LogOutButton } from "../LogOutButton";
import { NotificationButtonDesktop } from "../NotificationsButton";
import { AdminDashboardButtonDesktop } from "../AdminDashboardButtonDesktop";

export function SessionRelatedDesktop() {
  const { data: session } = useSession();
  return (
    <>
      {session ? (
        <>
          <Button variant="ghost" className="flex items-center gap-2" aria-label="Ver mis Pedidos" asChild>
            <Link href="/orders">
              <HomeIcon className="w-4 h-4 text-muted-foreground" />
              <span className="hidden lg:inline text-muted-foreground">
                Mis Pedidos
              </span>
            </Link>
          </Button>
          <CartClientPart />
          <NotificationButtonDesktop />
          {session.user.role == 'ADMIN' ? (
            <AdminDashboardButtonDesktop />
          ) : (<></>)}
          <LogOutButton />
        </>
      ) : (
        <Button variant="ghost" className="flex items-center gap-2" asChild>
          <Link href="/login">
            <LogIn className="w-4 h-4 text-muted-foreground" />
            <span className="hidden lg:inline text-muted-foreground">
              Iniciar Sesión{" "}
            </span>
          </Link>
        </Button>
      )}
    </>
  );
}
