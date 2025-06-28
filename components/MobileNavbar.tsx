"use client";
import {
  ChevronDown,
  ChevronUp,
  Gamepad2,
  HomeIcon,
  LogInIcon,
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
import SearchBarMobile from "./SearchBarMobile";
import { CartClientPart, CartClientPartMobile } from "./CartClientPart";
interface Props {
  user: { id: number; email: string } | null;
}

function MobileNavbar({ user }: Props) {
  const [showCategories, setShowCategories] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const handleLogOut = () => {
    return async () => {
      try {
        const response = await fetch("/api/auth/logout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        });
        if (response.ok) {
          window.location.href = "/";
        } else {
          console.error("Logout failed");
        }
      } catch (error) {
        console.error("Error during logout:", error);
      }
    };
  };
  return (
    <div className="flex md:hidden items-center space-x-2 ">
      <ModeToggle />

      <Sheet open={showMobileMenu} onOpenChange={setShowMobileMenu}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <MenuIcon className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className=" w-[300px]  ">
          <SheetHeader>
            <SheetTitle className="text-muted-foreground text-2xl text-center font-mono">
              TechStore
            </SheetTitle>
          </SheetHeader>
          <nav className="flex flex-col space-y-4 mt-6">
            <SearchBarMobile />
            <div>
              <Button
                variant="ghost"
                className="flex items-center gap-3 justify-start text-muted-foreground text-lg font-light font-mono w-full"
                onClick={() => setShowCategories(!showCategories)}
              >
                <Gamepad2 className="w-4 h-4" />
                Productos
                {!showCategories ? <ChevronDown /> : <ChevronUp />}
              </Button>
              {showCategories && (
                <div className="ml-8 mt-2 flex flex-col gap-4">
                  <Link
                    href="/category?c=procesadores&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Procesadores
                  </Link>
                  <Link
                    href="/category?c=placas-de-video&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Placas de Video
                  </Link>
                  <Link
                    href="/category?c=memorias-ram&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Memorias Ram
                  </Link>
                  <Link
                    href="/category?c=placas-madre&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Placas Madre
                  </Link>
                  <Link
                    href="/category?c=almacenamiento&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Almacenamiento
                  </Link>
                  <Link
                    href="/category?c=monitores&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Monitores
                  </Link>
                  <Link
                    href="/category?c=perifericos&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Perifericos
                  </Link>
                  <Link
                    href="/category?c=gabinetes&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Gabinetes
                  </Link>
                  <Link
                    href="/category?c=refrigeracion&page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Refrigeración
                  </Link>
                  <Link
                    href="/products?page=1"
                    className="text-sm text-muted-foreground hover:underline"
                  >
                    Ver todos
                  </Link>
                </div>
              )}
            </div>

            {user ? (
              <>
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 justify-start text-muted-foreground text-lg font-light font-mono"
                  asChild
                >
                  <Link href="/pedidos">
                    <HomeIcon className="w-4 h-4" />
                    Mis Pedidos
                  </Link>
                </Button>

                <CartClientPartMobile />

                <Button
                  variant="ghost"
                  className="flex items-center gap-3 justify-start w-full text-muted-foreground text-lg font-light font-mono"
                  onClick={handleLogOut()}
                >
                  <LogOutIcon className="w-4 h-4" />
                  Cerrar Sesíon
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="ghost"
                  className="flex items-center gap-3 justify-start text-muted-foreground text-lg font-light font-mono"
                  asChild
                >
                  <Link href="/login">
                    <LogInIcon className="w-4 h-4" />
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
