"use client";
import { HomeIcon, LogIn, LogOutIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ModeToggle from "@/components/ModeToggle";
import { CartClientPart } from "@/components/CartClientPart";
import DropDownCategories from "./DropDownCategories";
import { SearchButton } from "./SearchButton";
interface Props {
  user: { id: number; email: string } | null;
}

function DesktopNavbar({ user }: Props) {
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
    <div className="hidden md:flex items-center space-x-4">
      <SearchButton />
      <DropDownCategories />
      {user ? (
        <>
          <Button variant="ghost" className="flex items-center gap-2" asChild>
            <Link href="/pedidos">
              <HomeIcon className="w-4 h-4 text-muted-foreground" />
              <span className="hidden lg:inline text-muted-foreground">
                Mis Pedidos
              </span>
            </Link>
          </Button>
          <CartClientPart />
          <Button
            variant="ghost"
            className="flex items-center gap-2"
            onClick={handleLogOut()}
          >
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
