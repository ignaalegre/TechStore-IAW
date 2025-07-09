import Link from "next/link";
import { Button } from "../ui/button";
import { Settings } from "lucide-react";

export default function AdminDashboardButtonMobile() {
    return (
        <Button
            variant="ghost"
            className="flex items-center gap-3 justify-start text-muted-foreground text-lg font-light font-mono"
            asChild
        >
            <Link href="/admin/dashboard">
                <Settings className="w-4 h-4" />
                Dashboard
            </Link>
        </Button>
    )
}