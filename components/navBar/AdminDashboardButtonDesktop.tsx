"use client"
import { Button } from "../ui/button";
import { Settings } from "lucide-react";
import Link from "next/link";

export function AdminDashboardButtonDesktop() {
    return (
        <Button variant="ghost" className="flex items-center gap-2" asChild>
            <Link href="/admin/dashboard">
                <Settings className="w-4 h-4 text-muted-foreground" />
                <span className="hidden lg:inline text-muted-foreground">
                    Dashboard
                </span>
            </Link>
        </Button>
    );
}