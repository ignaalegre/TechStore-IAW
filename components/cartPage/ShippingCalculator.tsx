import React, { useState, useEffect } from "react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { SearchCheckIcon } from "lucide-react";
import { getProvinciaCode } from "@/lib/shippingUtils";
import { provincias } from "@/lib/shippingUtils"; // Assuming you have a JSON file with provinces
import ShippingCost from "../productPage/ShippingCost";

interface ShippingCalculatorProps {
  shippingMethod: string;
  setShippingMethod: (value: string) => void;
  shippingCost: number | null;
  setShippingCost: (value: number | null) => void;
  getSubtotal: () => number;
}

export function ShippingCalculator({
  shippingMethod,
  setShippingMethod,
  setShippingCost,
  shippingCost,
}: ShippingCalculatorProps) {
  const [provincia, setProvincia] = useState<string>("");
  const [postalCode, setPostalCode] = useState<string>("");
  const [shippingCostSucursal, setShippingCostSucursal] = useState<
    number | null
  >(null);
  const [shippingCostDomicilio, setShippingCostDomicilio] = useState<
    number | null
  >(null);

  // Reset shipping cost on method/provincia/postalCode change
  useEffect(() => {
    if (shippingMethod === "pickup") {
      setShippingCost(0);
    } else {
      setShippingCost(null);
    }
  }, [shippingMethod, provincia, postalCode]);

  const fetchShippingCosts = async () => {
    if (!postalCode || provincia == "" || postalCode.length !== 4) {
      toast.error(
        "Por favor, seleccione una provincia y un código postal válido."
      );
      return null;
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
      return {
        sucursal: data.paqarClasico.aSucursal,
        domicilio: data.paqarClasico.aDomicilio,
      };
    } catch (error) {
      toast.error(
        "Error al obtener los costos de envío. Por favor, intente nuevamente."
      );
      return null;
    }
  };

  const handleShippingCosts = async () => {
    const costs = await fetchShippingCosts();
    if (!costs) return;

    setShippingCostSucursal(costs.sucursal);
    setShippingCostDomicilio(costs.domicilio);

    if (shippingMethod === "sucursal") {
      if (costs.sucursal !== null) {
        setShippingCost(costs.sucursal);
      } else {
        toast.error("No se pudo obtener el costo de envío a sucursal.");
      }
    } else if (shippingMethod === "domicilio") {
      if (costs.domicilio !== null) {
        setShippingCost(costs.domicilio);
      } else {
        toast.error("No se pudo obtener el costo de envío a domicilio.");
      }
    } else {
      setShippingCost(0); // For pickup
    }
  };

  const getShippingCost = (
    shippingMethod: string,
    subtotal: number
  ): number => {
    if (shippingMethod === "pickup") {
      return 0;
    } else if (shippingMethod === "sucursal") {
      if (shippingCostSucursal === null) {
        return -1;
      }
      return subtotal > 99999 ? 0 : shippingCostSucursal ?? -1;
    } else if (shippingMethod === "domicilio") {
      if (shippingCostDomicilio === null) {
        return -1;
      }
      return subtotal > 99999 ? 0 : shippingCostDomicilio ?? -1;
    }
    return 0; // Default case
  };

  return (
    <div>
      <div className="space-y-3 flex flex-col">
        <Label>Forma de Envío</Label>
        <div className="flex flex-col gap-4">
          <Select
            value={shippingMethod}
            onValueChange={(value) => {
              setShippingMethod(value);
              value == "pickup" ? setShippingCost(0) : setShippingCost(null); // Reset shipping cost when method changes
            }}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pickup">Retirar en Tienda - GRATIS</SelectItem>
              <SelectItem value="sucursal">Envío a Sucursal</SelectItem>
              <SelectItem value="domicilio">Envío a Domicilio</SelectItem>
            </SelectContent>
          </Select>

          {shippingMethod !== "pickup" && (
            <>
              <div>
                <Label htmlFor="provincia-select">Provincia</Label>
                <Select
                  value={provincia}
                  onValueChange={(value) => {
                    setProvincia(value);
                    setShippingCost(null);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Seleccione provincia" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.keys(provincias).map((prov) => (
                      <SelectItem key={prov} value={prov}>
                        {prov
                          .replace(/-/g, " ")
                          .replace(/\b\w/g, (l) => l.toUpperCase())}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="postal-code-input">Código Postal</Label>
                <input
                  id="postal-code-input"
                  type="text"
                  value={postalCode}
                  onChange={(e) => {
                    setPostalCode(e.target.value);
                    setShippingCost(null);
                  }}
                  className="border rounded px-2 py-1 w-32"
                  placeholder="Ej: 1234"
                  maxLength={4}
                  pattern="\d*"
                  inputMode="numeric"
                />
              </div>
              <Button variant="outline" onClick={() => handleShippingCosts()}>
                <SearchCheckIcon />
              </Button>
            </>
          )}
        </div>

        <div className="flex justify-between text-sm">
          <span>Envio:</span>
          <span>${shippingCost}</span>
          <span>{shippingMethod}</span>
        </div>
      </div>
    </div>
  );
}

export default ShippingCalculator;
