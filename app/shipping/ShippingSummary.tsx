import { Building2, Home, Store } from "lucide-react";
import { SHIPPING_OPTIONS } from "@/lib/shippingUtils";

export function ShippingSummary({
    shippingMethod,
    shippingFee,
    codigoPostal,
}: {
    shippingMethod: string;
    shippingFee: number;
    codigoPostal: string;
}) {
    if (!shippingMethod) return null;

    const selected = SHIPPING_OPTIONS.find((opt) => opt.value === shippingMethod);

    return (
        <div className="space-y-2">
            <label className="text-sm font-medium">Costo de Envío</label>
            <div className="flex justify-between items-center p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 dark:from-blue-950/20 dark:to-indigo-950/20 dark:border-blue-800 rounded-lg">
                <div className="flex items-center gap-3">
                    {shippingMethod === "retiro-local" && <Store className="h-5 w-5 text-green-600" />}
                    {shippingMethod === "domicilio" && <Home className="h-5 w-5 text-blue-600" />}
                    {shippingMethod === "sucursal" && <Building2 className="h-5 w-5 text-blue-600" />}
                    <div>
                        <p className="font-medium">{selected?.label}</p>
                        <p className="text-sm text-muted-foreground">
                            {shippingMethod === "retiro-local"
                                ? "Sin costo adicional"
                                : `Código Postal: ${codigoPostal}`}
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <p className={`text-lg font-bold ${shippingFee === 0 ? "text-green-600" : "text-blue-600"}`}>
                        {shippingFee === 0 ? "GRATIS" : `$${shippingFee.toFixed(2)}`}
                    </p>
                    <p className="text-xs text-muted-foreground">ARS</p>
                </div>
            </div>
        </div>
    );
}
