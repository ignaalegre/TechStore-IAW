import React from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Truck, SearchCheckIcon } from "lucide-react";
import { ComboBoxProvincias } from "@/components/productPage/ComboBoxProvincias";
import { toast } from "react-hot-toast";
import { getProvinciaCode } from "@/lib/shippingUtils";

function ShippingCost() {
  const [postalCode, setPostalCode] = useState("");
  const [provincia, setProvincia] = useState("Buenos Aires");
  const [shippingCostSucursal, setShippingCostSucursal] = useState<
    number | null
  >(null);
  const [shippingCostDomicilio, setShippingCostDomicilio] = useState<
    number | null
  >(null);

  const fetchShippingCosts = async () => {
    if (!postalCode || provincia == "" || postalCode.length !== 4) {
      toast.error(
        "Por favor, seleccione una provincia y un código postal válido."
      );
      return;
    }

    const provinciaCode = getProvinciaCode(provincia);
    console.log("Fetching shipping costs for:", {
      provincia,
      postalCode,
      provinciaCode,
    });
    try {
      const response = await fetch(
        `http://localhost:3000/api/correoArgentino?cpOrigen=8000&cpDestino=${postalCode}&provinciaOrigen=AR-B&provinciaDestino=${provinciaCode}`
      );

      if (!response.ok) {
        throw new Error("Error fetching shipping costs");
      }

      const data = await response.json();
      console.log("Shipping costs data:", data);
      setShippingCostSucursal(data.paqarClasico.aSucursal);
      setShippingCostDomicilio(data.paqarClasico.aDomicilio);
    } catch (error) {
      setShippingCostSucursal(null);
      setShippingCostDomicilio(null);
      toast.error(
        "Error al obtener los costos de envío. Por favor, intente nuevamente."
      );
    }
  };

  return (
    <div>
      {" "}
      {/* Delivery Calculator */}
      <Card className="mt-6">
        <CardContent className="p-4">
          <div className="space-y-3">
            <Label
              htmlFor="postal-code"
              className="text-sm font-medium flex items-center gap-2"
            >
              <Truck className="h-4 w-4" />
              Calcular costo de envío
            </Label>

            <div className="flex flex-wrap gap-2">
              <ComboBoxProvincias
                value={provincia}
                onChange={(value) => setProvincia(value)}
              />
              <Input
                id="postal-code"
                type="number"
                placeholder="CP"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="flex-1 min-w-[50px] "
              />

              <Button variant="outline" onClick={() => fetchShippingCosts()}>
                <SearchCheckIcon />
              </Button>
              {shippingCostSucursal && (
                <Label className="text-sm font-medium flex items-center gap-2">
                  Envio a sucursal : ${shippingCostSucursal?.toFixed(2)}
                </Label>
              )}
              {shippingCostDomicilio && (
                <Label className="text-sm font-medium flex items-center gap-2">
                  Envio a Domicilio : ${shippingCostDomicilio?.toFixed(2)}
                </Label>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ShippingCost;
