import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Phone } from "lucide-react";

export function PersonalInfoFields() {
    return (
        <div className="space-y-4">
            <h1 className="text-lg font-semibold border-b pb-2">Información Personal</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="address">Dirección Completa</Label>
                    <Input
                        id="address"
                        name="address"
                        type="text"
                        placeholder="Ej: Av. Corrientes 1234"
                        required
                    />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone" className="flex gap-1 items-center">
                        <Phone className="h-4 w-4" /> Teléfono
                    </Label>
                    <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Ej: +54 11 1234-5678"
                        required
                    />
                </div>
            </div>
        </div>
    );
}
