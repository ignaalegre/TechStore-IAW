"use client";

import { SHIPPING_OPTIONS } from "@/lib/shippingUtils";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Loader2 } from "lucide-react";
import { useEffect, useRef } from "react";

export function ShippingMethodSelector({
    shippingMethod,
    domicilioFee,
    sucursalFee,
    isLoading,
    error,
    showWarning,
    onSelect,
}: {
    shippingMethod: string;
    domicilioFee: number;
    sucursalFee: number;
    isLoading: boolean;
    error: string;
    showWarning: boolean;
    onSelect: (value: string) => void;
}) {
    const hiddenInputRef = useRef<HTMLInputElement>(null);

    // sincronizamos el input hidden con el valor seleccionado
    useEffect(() => {
        if (hiddenInputRef.current) {
            hiddenInputRef.current.value = shippingMethod;
        }
    }, [shippingMethod]);

    return (
        <div className="space-y-4">
            <input
                type="hidden"
                name="shippingMethod"
                ref={hiddenInputRef}
                value={shippingMethod}
            />

            {showWarning && (
                <Alert className="border-muted-foreground bg-accent">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                        Por favor, seleccione un método de envío para continuar.
                    </AlertDescription>
                </Alert>
            )}

            {error && (
                <Alert className="border-muted-foreground bg-accent">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {SHIPPING_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = shippingMethod === option.value;
                    const isDisabled =
                        isLoading &&
                        (option.value === "domicilio" || option.value === "sucursal");

                    return (
                        <div
                            key={option.value}
                            className={`cursor-pointer rounded-lg border-2 p-4 transition-all ${isSelected ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20" : "border-gray-200 dark:border-gray-700"} ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
                            onClick={() => !isDisabled && onSelect(option.value)}
                        >
                            <div className="flex flex-col items-center text-center space-y-2">
                                {isLoading && isSelected && (option.value === "domicilio" || option.value === "sucursal") ? (
                                    <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
                                ) : (
                                    <Icon className={`h-8 w-8 ${isSelected ? "text-blue-600" : "text-muted-foreground"}`} />
                                )}
                                <span className={`text-sm ${isSelected ? "text-blue-700 dark:text-blue-300 font-semibold" : "text-muted-foreground"}`}>
                                    {option.label}
                                </span>
                                {isSelected && option.value === "domicilio" && domicilioFee > 0 && (
                                    <span className="text-xs text-blue-600 font-medium">${domicilioFee.toFixed(2)}</span>
                                )}
                                {isSelected && option.value === "sucursal" && sucursalFee > 0 && (
                                    <span className="text-xs text-blue-600 font-medium">${sucursalFee.toFixed(2)}</span>
                                )}
                                {isSelected && option.value === "retiro-local" && (
                                    <span className="text-xs text-green-600 font-medium">Gratis</span>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
