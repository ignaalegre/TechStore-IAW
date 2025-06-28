"use client";
import { HomeIcon, LogIn, LogOutIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ModeToggle from "@/components/ModeToggle";
import { CartClientPart } from "@/components/CartClientPart";
import DropDownCategories from "./DropDownCategories";
import { SearchButton } from "./SearchButton";
import { signOut, useSession } from "next-auth/react";

function DesktopNavbar() {
  const { data: session } = useSession();
  return (
    <div className="hidden md:flex items-center space-x-4">
      <SearchButton />
      <DropDownCategories />
      {session ? (
        <>
          <Button variant="ghost" className="flex items-center gap-2" asChild>
            <Link href={`/orders/client/${session.user.id}`}>
              <HomeIcon className="w-4 h-4 text-muted-foreground" />
              <span className="hidden lg:inline text-muted-foreground">
                Mis Pedidos
              </span>
            </Link>
          </Button>
          <CartClientPart />
          <Button variant="ghost" className="flex items-center gap-2" onClick={() => signOut({ callbackUrl: '/' })}>
            <LogOutIcon className="w-4 h-4 text-muted-foreground" />
          </Button>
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
      <ModeToggle />
    </div>
  );
}
export default DesktopNavbar;
