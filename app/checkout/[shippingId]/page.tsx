import { getCart } from "@/app/actions/cart/getCart";
import { getShippingDetails } from "@/app/actions/shipping/getShippingDetails";
import { redirect } from "next/navigation";
import { CheckoutButton } from "./CheckoutButton";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Package, MapPin, Phone, Truck, CreditCard, Gift } from "lucide-react";

type Props = {
  params: Promise<{
    shippingId: string;
  }>
};

const FREE_SHIPPING_THRESHOLD = 500000;

export default async function CheckoutPage({ params }: Props) {
  const cartResponse = await getCart();
  if ("error" in cartResponse) {
    redirect("/cart");
  }

  const cart = cartResponse.data;
  const subtotal = cart.items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const shippingId = Number((await params).shippingId);
  if (!shippingId || isNaN(shippingId)) {
    redirect("/shipping");
  }

  const shippingResponse = await getShippingDetails(shippingId);
  if ("error" in shippingResponse) {
    redirect("/shipping");
  }

  const shipping = shippingResponse.data;

  const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
  const shippingCost = isFreeShipping ? 0 : shipping.shippingFee;
  const grandTotal = subtotal + shippingCost;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Confirmación de Compra
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Revisa tu pedido antes de finalizar la compra
          </p>
          {isFreeShipping && (
            <div className="mt-4 inline-flex items-center gap-2 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 px-4 py-2 rounded-full text-sm font-medium">
              <Gift className="h-4 w-4" />
              ¡Envío gratis !
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="shadow-sm dark:shadow-gray-800/20">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Package className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  Productos ({cart.items.length})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.items.map((item, index) => (
                  <div key={item.productId}>
                    <div className="flex items-center justify-between py-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                          {item.product.name}
                        </h3>
                        <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                          <span>${item.product.price.toFixed(2)} c/u</span>
                          <Badge variant="secondary" className="text-xs">
                            Cantidad: {item.quantity}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg text-gray-900 dark:text-gray-100">
                          ${(item.product.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                    {index < cart.items.length - 1 && <Separator />}
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="shadow-sm dark:shadow-gray-800/20">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <Truck className="h-5 w-5 text-green-600 dark:text-green-400" />
                  Detalles de Envío
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-gray-500 dark:text-gray-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">
                          Dirección
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {shipping.address}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {shipping.city}, {shipping.provincia}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <Phone className="h-4 w-4 text-gray-500 dark:text-gray-400 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">
                          Teléfono
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {shipping.phone}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <Separator />
                <div className="flex justify-between items-center">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      Método de Envío
                    </p>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      {shipping.shippingMethod}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {isFreeShipping ? (
                      <>
                        <Badge
                          variant="outline"
                          className="text-sm line-through text-gray-400"
                        >
                          ${shipping.shippingFee.toFixed(2)}
                        </Badge>
                        <Badge className="text-sm bg-green-600 hover:bg-green-700">
                          $0.00
                        </Badge>
                      </>
                    ) : (
                      <Badge variant="outline" className="text-sm">
                        ${shipping.shippingFee.toFixed(2)}
                      </Badge>
                    )}
                  </div>
                </div>
                {!isFreeShipping && subtotal > 0 && (
                  <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                    <p className="text-sm text-blue-800 dark:text-blue-400">
                      💡 Agrega $
                      {(FREE_SHIPPING_THRESHOLD - subtotal).toFixed(2)} más para
                      obtener envío gratis
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <Card className="shadow-lg dark:shadow-gray-800/20 sticky top-8">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2 text-xl">
                  <CreditCard className="h-5 w-5 text-purple-600 dark:text-purple-400" />
                  Resumen del Pedido
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600 dark:text-gray-400">
                    <span>Envío</span>
                    <div className="flex items-center gap-2">
                      {isFreeShipping ? (
                        <>
                          <span className="line-through text-gray-400">
                            ${shipping.shippingFee.toFixed(2)}
                          </span>
                          <span className="text-green-600 dark:text-green-400 font-medium">
                            $0.00
                          </span>
                        </>
                      ) : (
                        <span>${shipping.shippingFee.toFixed(2)}</span>
                      )}
                    </div>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-gray-100">
                    <span>Total</span>
                    <span>${grandTotal.toFixed(2)}</span>
                  </div>
                  {isFreeShipping && (
                    <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                      Ahorraste ${shipping.shippingFee.toFixed(2)} en envío
                    </div>
                  )}
                </div>

                <div className="pt-4">
                  <CheckoutButton cart={cart} shippingId={shipping.id} />
                </div>

                <div className="text-xs text-gray-500 dark:text-gray-400 text-center pt-2">
                  <p>
                    Al proceder con el pago, aceptas nuestros términos y
                    condiciones.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
