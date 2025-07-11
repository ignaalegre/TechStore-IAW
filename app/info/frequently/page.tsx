import {
  Package,
  Clock,
  CreditCard,
  Shield,
  RefreshCw,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export const metadata = {
  title: "TechStore - Frequently",
  description: "FAQ"
}

export default function Component() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">
            🧠 Preguntas Frecuentes
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Encontrá respuestas a las consultas más comunes sobre nuestros
            productos y servicios. Si no encontrás lo que buscás, no dudes en
            contactarnos.
          </p>
        </div>

        {/* FAQ Accordion */}
        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem
            value="shipping"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span className="font-semibold">
                  📦 ¿Hacen envíos a todo el país?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              Sí, realizamos envíos a todo el territorio argentino mediante
              servicios de paquetería seguros y con seguimiento. También podés
              retirar tu compra en nuestro local en Bahía Blanca.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="delivery-time"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-green-600 dark:text-green-400" />
                <span className="font-semibold">
                  ⏱ ¿Cuánto tarda en llegar mi pedido?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              <p className="mb-2">
                Los tiempos de entrega varían según tu ubicación, pero
                generalmente son:
              </p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>24 a 72 hs en zonas urbanas</li>
                <li>Hasta 5 días hábiles en zonas más alejadas</li>
              </ul>
              <p className="mt-2">
                Siempre recibirás un número de seguimiento.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="payment-methods"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                <span className="font-semibold">
                  💳 ¿Qué medios de pago aceptan?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              <p className="mb-2">Aceptamos:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Tarjetas de crédito y débito</li>
                <li>Transferencia bancaria</li>
                <li>Mercado Pago</li>
                <li>Efectivo en nuestro local</li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="warranty"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-orange-600 dark:text-orange-400" />
                <span className="font-semibold">
                  🛠 ¿Los productos tienen garantía?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              Sí. Todos nuestros productos cuentan con garantía oficial del
              fabricante, y nosotros te ayudamos en la gestión si necesitás
              hacer uso de ella.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="returns"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <RefreshCw className="h-5 w-5 text-red-600 dark:text-red-400" />
                <span className="font-semibold">
                  🔄 ¿Puedo cambiar o devolver un producto?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              Sí. Tenés hasta 10 días desde la recepción para solicitar un
              cambio o devolución, siempre que el producto esté sin uso y con su
              embalaje original.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="consultation"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                <span className="font-semibold">
                  🖥 ¿Puedo pedir asesoramiento antes de comprar?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              ¡Por supuesto! Podés escribirnos por WhatsApp o Instagram y te
              ayudamos a elegir lo que mejor se adapte a tu necesidad o
              presupuesto.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="stock"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <Package className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <span className="font-semibold">
                  📋 ¿Cómo sé si un producto está en stock?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              El stock se actualiza en tiempo real en nuestra página web. Si un
              producto aparece disponible, significa que lo tenemos en stock. En
              caso de dudas, podés consultarnos directamente.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="contact"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                <span className="font-semibold">
                  📞 ¿Cómo puedo contactarlos?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              <p className="mb-2">Podés contactarnos a través de:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>WhatsApp: Para consultas rápidas y asesoramiento</li>
                <li>Instagram: Mensajes directos</li>
                <li>Email: Para consultas más detalladas</li>
                <li>Teléfono: Durante horarios comerciales</li>
              </ul>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="location"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <MapPin className="h-5 w-5 text-rose-600 dark:text-rose-400" />
                <span className="font-semibold">📍 ¿Dónde están ubicados?</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              Nuestro local está ubicado en Bahía Blanca. Podés retirar tu
              compra personalmente en nuestro showroom, donde también podés ver
              los productos antes de decidir tu compra.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem
            value="installation"
            className="border rounded-lg px-6 bg-accent dark:border-gray-700"
          >
            <AccordionTrigger className="text-left hover:no-underline dark:text-white">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                <span className="font-semibold">
                  🔧 ¿Ofrecen servicio de instalación?
                </span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="pt-4 pb-2 text-muted-foreground dark:text-white">
              Dependiendo del producto, podemos ofrecer servicio de instalación
              o recomendarte técnicos especializados de confianza. Consultanos
              sobre tu producto específico para más información.
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Contact CTA */}
        <div className="mt-12 text-center p-8 bg-muted/50 dark:bg-muted/20 rounded-lg">
          <h2 className="text-xl font-semibold mb-2 dark:text-white">
            ¿No encontraste tu respuesta?
          </h2>
          <p className="text-muted-foreground mb-4">
            Estamos acá para ayudarte. Contactanos y te respondemos a la
            brevedad.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Mail className="h-4 w-4" />
              <span>Instagram</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>Teléfono</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
