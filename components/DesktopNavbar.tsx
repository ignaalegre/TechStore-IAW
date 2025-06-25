import { BellIcon, Gamepad2, HomeIcon, LogIn, UserIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import ModeToggle from "@/components/ModeToggle";
import { getUserFromCookie } from "@/lib/getUserFromCookie";
import { CartClientPart } from "@/components/CartClientPart";

async function DesktopNavbar() {
  //const user = await getUserFromCookie();
  const user = false; // Simulating user for demonstration purposes

  return (
    <div className="hidden md:flex items-center space-x-4">
      <Button variant="ghost" className="flex items-center gap-2" asChild>
        <Link href="/">
          <HomeIcon className="w-4 h-4" />
          <span className="hidden lg:inline">Inicio</span>
        </Link>
      </Button>

      <Button variant="ghost" className="flex items-center gap-2" asChild>
        <Link href="/cart">
          <Gamepad2 className="w-4 h-4" />
          <span className="hidden lg:inline">Productos </span>
        </Link>
      </Button>

      {user ? (
        <>
          <Button variant="ghost" className="flex items-center gap-2" asChild>
            <Link href="/pedidos">
              <HomeIcon className="w-4 h-4" />
              <span className="hidden lg:inline">Mis Pedidos</span>
            </Link>
          </Button>
          <CartClientPart />
        </>
      ) : (
        <Button variant="ghost" className="flex items-center gap-2" asChild>
          <Link href="/login">
            <LogIn className="w-4 h-4" />
            <span className="hidden lg:inline">Iniciar Sesión </span>
          </Link>
        </Button>
      )}
      <ModeToggle />
    </div>
  );
}
export default DesktopNavbar;
