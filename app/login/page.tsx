
import { Button } from "@/components/ui/button";
import { LoginForm } from "./LoginForm";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
  CardContent,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { UserCheck } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "TechStore - Login",
  description: "Iniciar sesión"
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 dark:from-background dark:to-slate-950 p-4">
      <div className="w-full max-w-md space-y-6">
        <Card className="shadow-lg">
          <CardHeader className="space-y-4 pb-6">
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

          <LoginForm />

          <CardFooter className="flex flex-col space-y-4 pt-2 mt-4">
            <div className="relative w-full flex items-center my-4">
              <Separator />
              <span className="absolute left-1/2 -translate-x-1/2 bg-white dark:bg-slate-900 px-2 text-xs text-muted-foreground">
                ¿No tienes cuenta?
              </span>
            </div>
            <Button asChild className="w-full h-11 rounded-md bg-slate-300 dark:bg-slate-700 text-slate-900 dark:text-slate-100 text-sm font-medium hover:bg-slate-400 dark:hover:bg-slate-600 transition-colors">
              <Link href="/register">Registrarse</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
