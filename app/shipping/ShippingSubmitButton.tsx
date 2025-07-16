import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";

export function ShippingSubmitButton({
    disabled,
    isLoading,
}: {
    disabled: boolean;
    isLoading: boolean;
}) {
    return (
        <>
            <Label className="block text-sm font-bold border-2 p-4 rounded-2xl mx-auto text-center w-full">
                El envío es gratis para compras mayores a $500,000.
            </Label>
            <div className="pt-6">
                <Button
                    type="submit"
                    disabled={disabled}
                    className="w-full h-12 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:scale-102 transition-transform duration-200"
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Calculando costos...
                        </>
                    ) : (
                        "Continuar al Pago"
                    )}
                </Button>
            </div>
        </>
    );
}
