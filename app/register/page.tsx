export const metadata = {
    title: "TechStore - Registro",
    description: "Completá tu información para crear una nueva cuenta",
};

// app/(auth)/register/page.tsx — Server Component con estilos visuales actualizados

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { UserPlus } from "lucide-react";
import RegisterClientForm from "@/components/registerPage/RegisterClientForm";

export default function RegisterClientPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-background p-4">
            <div className="w-full max-w-sm">
                <Card className="rounded-2xl shadow-md border border-slate-100 dark:border-slate-800">
                    <CardHeader className="space-y-3 pt-6 pb-2">
                        <div className="flex justify-center">
                            <div className="p-3 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-md">
                                <UserPlus className="w-6 h-6 text-white" />
                            </div>
                        </div>
                        <div className="text-center space-y-1">
                            <CardTitle className="text-xl font-semibold">Crear tu cuenta</CardTitle>
                            <CardDescription className="text-sm text-muted-foreground">
                                Completa los campos para comenzar
                            </CardDescription>
                        </div>
                    </CardHeader>

                    <RegisterClientForm />

                    <CardFooter className="flex flex-col space-y-3">
                        <div className="relative w-full flex items-center">
                            <Separator />
                            <span className="absolute left-1/2 -translate-x-1/2 bg-white dark:bg-background px-2 text-xs text-muted-foreground">
                                ¿Ya tienes cuenta?
                            </span>
                        </div>
                        <RegisterClientFooter />
                    </CardFooter>
                </Card>
            </div>
        </div>
    );
}

function RegisterClientFooter() {
    return (
        <form action="/login" method="get" className="w-full">
            <button
                type="submit"
                className="w-full h-11 rounded-md bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-slate-100 text-sm font-medium hover:bg-slate-400 dark:hover:bg-slate-600 transition-colors"
            >
                Iniciar sesión
            </button>
        </form>
    );
}


