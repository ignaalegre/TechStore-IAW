"use client"

import { notifyProductToSubscribers } from "@/app/actions/notifications/notificationsActions";
import { toggleProduct } from "@/app/actions/products/toggleProductStock";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Product } from "@prisma/client";
import { Edit, Eye, EyeOff, Megaphone, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";

export default function ProductDropdownMenu({ product }: { product: Product }) {

    const handleToggleStock = async () => {
        const res = await toggleProduct(product.id);
        if (res.error) {
            toast.error(res.error);
            return;
        }

        toast.success(
            `Producto ${res.inStock ? "activado" : "desactivado"} correctamente`
        );
    };

    const notifyProduct = async () => {
        const res = await notifyProductToSubscribers(product.id);
        if (res.success) {
            toast.success(`Notificación enviada a ${res.sent} usuarios`);
        } else {
            toast.error(res.error || "Error al enviar la notificación");
        }
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger
                asChild
                aria-label="Mostrar opciones"
            >
                <Button variant="ghost" className="h-8 w-8 p-0">
                    <MoreHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                    <Link href={`/admin/products/${product.id}/edit`}>
                        <Edit className="mr-2 h-4 w-4" />
                        Editar
                    </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => notifyProduct()}
                    disabled={!product.inStock}
                >
                    <Megaphone className="mr-2 h-4 w-4" />
                    Publicitar producto
                </DropdownMenuItem>
                <DropdownMenuItem
                    onClick={() => handleToggleStock()}
                    className={
                        product.inStock
                            ? "text-orange-600"
                            : "text-green-600"
                    }
                >
                    {product.inStock ? (
                        <>
                            <EyeOff className="mr-2 h-4 w-4" />
                            Desactivar
                        </>
                    ) : (
                        <>
                            <Eye className="mr-2 h-4 w-4" />
                            Activar
                        </>
                    )}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}