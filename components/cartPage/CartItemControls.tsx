"use client";

import { useTransition } from "react";
import { addToCart } from "@/app/actions/cart/addToCart";
import { removeFromCart } from "@/app/actions/cart/removeFromCart";
import { Button } from "@/components/ui/button";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation"

export function CartItemControls({ productId, quantity }: {
  productId: number;
  quantity: number;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleAdd = () => {
    startTransition(() => {
      addToCart(productId, 1);
    });
    router.refresh();
  };

  const handleRemove = () => {
    startTransition(() => {
      removeFromCart(productId, 1);
    });
    router.refresh();
  };

  const handleCompleteRemove = () => {
    startTransition(() => {
      removeFromCart(productId, quantity);
    });
    router.refresh();
  };

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="sm" onClick={handleRemove} disabled={isPending} aria-label="Disminuir cantidad">
        <Minus className="h-3 w-3" />
      </Button>
      <span className="px-2">{quantity}</span>
      <Button variant="outline" size="sm" onClick={handleAdd} disabled={isPending} aria-label="Aumentar cantidad">
        <Plus className="h-3 w-3" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleCompleteRemove}
        disabled={isPending}
        className="text-red-500"
        aria-label="Eliminar producto"
      >
        <Trash2 className="h-4 w-4" />
      </Button>
    </div>
  );
}
