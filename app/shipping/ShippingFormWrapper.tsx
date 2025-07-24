import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { handleSubmit } from "./handleSubmit";

export function ShippingFormWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen py-8 px-4">
            <div className="max-w-2xl mx-auto">
                <Card className="shadow-lg">
                    <CardHeader className="text-center pb-6">
                        <CardTitle className="text-3xl font-light dark:text-white font-mono flex items-center justify-center gap-2">
                            <MapPin className="h-8 w-8 text-blue-600" />
                            Datos Personales y Envío
                        </CardTitle>
                        <p className="text-muted-foreground mt-2">
                            Complete sus datos para continuar con el checkout
                        </p>
                    </CardHeader>

                    <CardContent className="space-y-6">
                        <form action={handleSubmit} className="space-y-6">
                            {children}
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
