import Link from "next/link";
import { Award, Clock, Heart, Shield, Truck, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "TechStore - About Us",
  description: "información sobre nuestra comunidad"
}

export default function Component() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-16 lg:py-24 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            ¿Quiénes somos?
          </h1>
          <div className="text-lg lg:text-xl text-gray-600 dark:text-gray-300 leading-relaxed space-y-6">
            <p>
              En <span className="font-light font-mono">TechStore</span>, somos
              apasionados por la tecnología y el rendimiento. Nacimos con la
              misión de acercarte lo mejor en hardware, desde componentes de
              alto rendimiento hasta soluciones confiables para tu setup diario.
            </p>
            <p>
              Con años de experiencia en el rubro, entendemos lo importante que
              es contar con productos de calidad, asesoramiento honesto y envíos
              rápidos. Por eso, trabajamos con marcas líderes y nos esforzamos
              cada día para ofrecerte un servicio personalizado, ya seas gamer,
              profesional o entusiasta del hardware.
            </p>
            <p>
              No somos solo una tienda: somos parte de una comunidad que ama
              armar, optimizar y disfrutar cada equipo al máximo.
            </p>
          </div>
          <div className="mt-8">
            <p className="text-2xl font-light font-mono text-muted-foreground">
              TechStore. Lleva tu equipo al siguiente nivel.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-accent ">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Lo que nos define
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Estos son los valores que nos impulsan cada día
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-700">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Award className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Productos de Calidad
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Trabajamos con marcas líderes para garantizar el mejor
                  rendimiento y durabilidad.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-700">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Asesoramiento Honesto
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Te ayudamos a encontrar exactamente lo que necesitas, sin
                  vueltas ni complicaciones.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-700">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Envíos Rápidos
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Entendemos tu ansiedad por armar tu setup. Por eso priorizamos
                  la velocidad de entrega.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-700">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Comunidad
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Somos parte de una comunidad apasionada por la tecnología y el
                  hardware.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-700">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Pasión por la Tecnología
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Cada producto que vendemos refleja nuestra pasión por el
                  rendimiento y la innovación.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow dark:bg-gray-700">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-indigo-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  Años de Experiencia
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Nuestra experiencia en el rubro nos permite ofrecerte el mejor
                  servicio personalizado.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            Para todos los entusiastas
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-md">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">G</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Gamers
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Componentes de alto rendimiento para llevar tu gaming al
                siguiente nivel.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-md">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">P</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Profesionales
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Soluciones confiables para workstations y equipos de trabajo
                exigentes.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 shadow-md">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Entusiastas
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Para quienes aman experimentar, optimizar y sacar el máximo
                provecho del hardware.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
            ¿Listo para potenciar tu setup?
          </h2>
          <p className="text-xl font-semibold text-gray-800 dark:text-white mb-8">
            Descubre nuestra selección de componentes y encontrá exactamente lo
            que necesitás.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products">
              <Button
                size="lg"
                className="text-white  bg-gradient-to-br from-green-500 to-teal-600 hover:scale-105 hover:shadow-2xl transition"
              >
                Ver Productos
              </Button>
            </Link>
            <Link href="/info/contact">
              <Button
                size="lg"
                className="text-white border-white bg-gradient-to-br from-blue-500 to-purple-600 hover:scale-105 hover:shadow-2xl transition"
              >
                Contactanos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
