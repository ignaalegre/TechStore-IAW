import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ARGENTINA_PROVINCES } from "@/lib/shippingUtils";

export function LocationSelector({
    provincia,
    setProvincia,
    codigoPostal,
    setCodigoPostal,
}: {
    provincia: string;
    setProvincia: (value: string) => void;
    codigoPostal: string;
    setCodigoPostal: (value: string) => void;
}) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
                <Label htmlFor="city">Ciudad</Label>
                <Input id="city" name="city" required placeholder="Ej: Buenos Aires" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="provincia">Provincia</Label>
                <Select value={provincia} onValueChange={setProvincia}>
                    <SelectTrigger aria-label="Elegir provincia">
                        <SelectValue placeholder="Seleccionar provincia" />
                    </SelectTrigger>
                    <SelectContent>
                        {ARGENTINA_PROVINCES.map((prov) => (
                            <SelectItem key={prov.code} value={prov.code}>
                                {prov.label}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
                <Input type="hidden" name="provincia" value={provincia} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="postalCode">Código Postal</Label>
                <Input
                    id="postalCode"
                    name="postalCode"
                    type="text"
                    value={codigoPostal}
                    onChange={(e) => setCodigoPostal(e.target.value)}
                    placeholder="Ej: 1001"
                    required
                    maxLength={4}
                />
            </div>
        </div>
    );
}
