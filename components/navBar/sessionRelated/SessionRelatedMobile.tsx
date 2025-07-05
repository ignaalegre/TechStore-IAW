"use client"
import { CartClientPartMobile } from "@/components/CartClientPart";
import { Button } from "@/components/ui/button";
import { HomeIcon, LogInIcon, LogOutIcon } from "lucide-react";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";

export function SessionRelatedMobile() {
    const { data: session } = useSession();
    return (
        <>
            {session ? (
                <>
                    <Button
                        variant="ghost"
                        className="flex items-center gap-3 justify-start text-muted-foreground text-lg font-light font-mono"
                        asChild
                    >
                        <Link href="/orders">
                            <HomeIcon className="w-4 h-4" />
                            Mis Pedidos
                        </Link>
                    </Button>

                    <CartClientPartMobile />

                    <Button
                        variant="ghost"
                        className="flex items-center gap-3 justify-start w-full text-muted-foreground text-lg font-light font-mono"
                        onClick={() => signOut({ callbackUrl: "/" })}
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
        </>
    )
}