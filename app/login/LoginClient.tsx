"use client";

import type React from "react";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";
import {
    Loader2,
    Mail,
    Lock,
    UserPlus,
    ArrowRight,
    AlertCircle,
    UserCheck,
} from "lucide-react";
import { signIn } from "next-auth/react";

export default function LoginClient() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const router = useRouter();

    async function handleSubmit(e: React.FormEvent) {
        setIsLoading(true);
        setTimeout(() => setIsLoading(false), 800); // Delay para la animacion
        e.preventDefault();
        setError("");

        const res = await signIn("credentials", {
            redirect: false,
            email,
            password,
        });

        if (res?.error) {
            setError("Email o contraseña incorrectos");
        } else {
            router.push("/"); // redirect a home
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center  bg-gradient-to-br from-slate-50 to-slate-100 dark:from-background dark:to-slate-950 p-4">
            <div className="w-full max-w-md space-y-6">
                <Card className="shadow-lg">
                    <CardHeader className="space-y-4 pb-6  ">
                        <div className="flex justify-center">
                            <div className="p-3 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 shadow-lg">
                                <UserCheck className="w-6 h-6 text-white" />
                            </div>
                        </div>

                        <div className="text-center space-y-2">
                            <CardTitle className="text-2xl font-semibold tracking-tight">
                                Iniciar Sesión
                            </CardTitle>
                            <CardDescription className="text-muted-foreground">
                                Completa los campos para acceder a tu cuenta.
                            </CardDescription>
                        </div>
                    </CardHeader>

                    <form onSubmit={handleSubmit}>
                        <CardContent className="space-y-6">
                            <div className="space-y-2">
                                <Label htmlFor="email" className="text-sm font-medium">
                                    Correo electrónico
                                </Label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="nombre@ejemplo.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="pl-10 h-11"
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="password" className="text-sm font-medium">
                                    Contraseña
                                </Label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="Mínimo 6 caracteres"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="pl-10 h-11"
                                        required
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {error && (
                                <Alert variant="destructive">
                                    <AlertCircle className="h-4 w-4" />
                                    <AlertDescription>{error}</AlertDescription>
                                </Alert>
                            )}
                        </CardContent>

                        <CardFooter className="flex flex-col space-y-4 pt-2 mt-4">
                            <Button
                                type="submit"
                                className="w-full h-11   text-white dark:text-black font-medium flex items-center justify-center gap-2 hover:scale-103"
                                disabled={isLoading}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                        Iniciando Sesión
                                    </>
                                ) : (
                                    <>
                                        Iniciar Sesión
                                        <ArrowRight className="h-4 w-4" />
                                    </>
                                )}
                            </Button>

                            <div className="relative w-full flex items-center my-4">
                                <Separator />
                                <span className="absolute left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900   px-2 text-xs text-muted-foreground">
                                    ¿No tienes cuenta?
                                </span>
                            </div>

                            <Button
                                type="button"
                                variant="ghost"
                                className="w-full h-11 bg-accent hover:bg-accent/80 hover:scale-103"
                                onClick={() => router.push("/register")}
                                disabled={isLoading}
                            >
                                Registrarse
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        </div>
    );
}
