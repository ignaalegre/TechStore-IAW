"use client"
import { signOut } from "next-auth/react";
import { Button } from "../ui/button";
import { LogOutIcon } from "lucide-react";

export function LogOutButton() {
    return (
        <Button variant="ghost" onClick={() => signOut({ callbackUrl: "/" })}>
            <LogOutIcon className="text-muted-foreground w-4 h-4 " />
        </Button>
    );
}