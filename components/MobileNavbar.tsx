"use client";
import {
  Gamepad2,
  HomeIcon,
  LogOutIcon,
  MenuIcon,
  UserIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";

import Link from "next/link";
import ModeToggle from "./ModeToggle";
interface Props {
  user: { id: number; email: string } | null;
}

function MobileNavbar({ user }: Props) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  return (
    <div className="flex md:hidden items-center space-x-2">
      <ModeToggle />

      <Sheet open={showMobileMenu} onOpenChange={setShowMobileMenu}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <MenuIcon className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-[300px]">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col space-y-4 mt-6">
            <Button
              variant="ghost"
              className="flex items-center gap-3 justify-start text-muted-foreground"
              asChild
            >
              <Link href="/">
                <Gamepad2 className="w-4 h-4" />
                Productos
              </Link>
            </Button>

            {user ? (
              <>
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 justify-start text-muted-foreground"
                  asChild
                >
                  <Link href="/pedidos">
                    <HomeIcon className="w-4 h-4" />
                    Mis Pedidos
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 justify-start text-muted-foreground"
                  asChild
                >
                  <Link href="/cart">
                    <UserIcon className="w-4 h-4" />
                    Carrito
                  </Link>
                </Button>
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 justify-start w-full text-muted-foreground"
                  asChild
                >
                  <Link href="/logout">
                    <LogOutIcon className="w-4 h-4" />
                    Cerrar Sesíon
                  </Link>
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 justify-start text-muted-foreground"
                  asChild
                >
                  <Link href="/login">
                    <UserIcon className="w-4 h-4" />
                    Iniciar Sesión
                  </Link>
                </Button>
              </>
            )}
          </nav>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export default MobileNavbar;
