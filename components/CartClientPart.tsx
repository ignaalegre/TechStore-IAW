"use client";
import { IoCartOutline } from "react-icons/io5";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Button } from "./ui/button";

export function CartClientPart() {
  const { cart } = useCart();
  return (
    <Button variant="ghost" className="flex items-center gap-2" asChild>
      <Link href="/cart">
        <IoCartOutline className="w-4 h-4 text-muted-foreground" />
        <span className="hidden lg:inline text-muted-foreground">
          Carrito ({cart.length})
        </span>
      </Link>
    </Button>
  );
}
