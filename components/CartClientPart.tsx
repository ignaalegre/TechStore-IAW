import { IoCartOutline } from "react-icons/io5";

import Link from "next/link";
import { Button } from "./ui/button";

export function CartClientPart() {
  return (
    <Button variant="ghost" className="flex items-center gap-2" asChild>
      <Link href="/cart">
        <IoCartOutline className="w-4 h-4 text-muted-foreground" />
        <span className="hidden lg:inline text-muted-foreground">
          Carrito
        </span>
      </Link>
    </Button>
  );
}

export function CartClientPartMobile() {
  return (
    <Button
      variant="ghost"
      className="flex items-center gap-3 justify-start text-muted-foreground text-lg font-light font-mono"
      asChild
    >
      <Link href="/cart">
        <IoCartOutline className="w-4 h-4" />
        Carrito
      </Link>
    </Button>
  );
}
