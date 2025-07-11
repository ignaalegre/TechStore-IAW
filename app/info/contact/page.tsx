import { Phone, MapPin, Store, Mail } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";


export const metadata = {
  title: "TechStore - Contact",
  description: "Contacto"
}

export default function Component() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 dark:bg-slate-900 bg-gray-50">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900/20">
              <Mail className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Contáctanos
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Estamos aquí para ayudarte
          </p>
        </div>

        <Card className="border border-gray-200 dark:border-gray-700 dark:bg-gray-800">
          <CardHeader className="text-center pb-4">
            <CardTitle className="flex items-center justify-center gap-2 text-xl text-gray-900 dark:text-white">
              <Store className="h-6 w-6" />
              TechStore
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Teléfono
                </p>
                <a
                  href="tel:+542914066408"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  +54 291 406-6408
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white">
                  Email
                </p>
                <a
                  href="mailto:contacto@techstore.com"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  contacto@techstore.com
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-gray-600 dark:text-gray-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900 dark:text-white mb-1">
                  Dirección
                </p>
                <div className="text-gray-600 dark:text-gray-400 space-y-1">
                  <p>San Andrés 800</p>
                  <p>Bahía Blanca, Buenos Aires</p>
                  <p>Argentina</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            ¡Esperamos tu consulta!
          </p>
        </div>
      </div>
    </div>
  );
}
