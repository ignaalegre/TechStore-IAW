"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Truck, SearchCheckIcon, MapPin, Home, Store } from "lucide-react";
import { toast } from "react-hot-toast";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { getShippingFee } from "@/app/actions/shipping/getShippingFee";

const PROVINCE_CODES: Record<string, string> = {
  "Ciudad Autónoma de Buenos Aires": "AR-C",
  "Buenos Aires": "AR-B",
  Catamarca: "AR-K",
  Chaco: "AR-H",
  Chubut: "AR-U",
  Córdoba: "AR-X",
  Corrientes: "AR-W",
  "Entre Ríos": "AR-E",
  Formosa: "AR-P",
  Jujuy: "AR-Y",
  "La Pampa": "AR-L",
  "La Rioja": "AR-F",
  Mendoza: "AR-M",
  Misiones: "AR-N",
  Neuquén: "AR-Q",
  "Río Negro": "AR-R",
  Salta: "AR-A",
  "San Juan": "AR-J",
  "San Luis": "AR-D",
  "Santa Cruz": "AR-Z",
  "Santa Fe": "AR-S",
  "Santiago del Estero": "AR-G",
  "Tierra del Fuego": "AR-V",
  Tucumán: "AR-T",
};

const PROVINCE_NAMES = Object.fromEntries(
  Object.entries(PROVINCE_CODES).map(([name, code]) => [code, name])
);

type ShippingCostProps = {
  onShippingChange: (value: number) => void;
  onPostalCodeChange: (value: string) => void;
  onProvinciaChange: (value: string) => void;
};

export function ShippingCost({
  onShippingChange,
  onPostalCodeChange,
  onProvinciaChange,
}: ShippingCostProps) {
  const [postalCode, setPostalCode] = useState("");
  const [provincia, setProvincia] = useState("AR-B");
  const [shippingCostSucursal, setShippingCostSucursal] = useState<
    number | null
  >(null);
  const [shippingCostDomicilio, setShippingCostDomicilio] = useState<
    number | null
  >(null);
  const [finalShippingCost, setFinalShippingCost] = useState<number>(0);
  const [selectedShippingOption, setSelectedShippingOption] =
    useState<string>("");

  useEffect(() => {
    onShippingChange(finalShippingCost);
  }, [finalShippingCost, selectedShippingOption]);
  useEffect(() => {
    onPostalCodeChange(postalCode);
    onProvinciaChange(provincia);
  }, [postalCode, provincia]);

  const fetchShippingCosts = async () => {
    if (!postalCode || provincia === '' || postalCode.length !== 4) {
      toast.error(
        "Por favor, seleccione una provincia y un código postal válido."
      );
      return;
    }

    try {
      const res = await getShippingFee({
        cpOrigen: '8000',
        cpDestino: postalCode,
        provinciaOrigen: 'AR-B',
        provinciaDestino: provincia,
      });

      if (!res.success) {
        throw new Error(res.error || 'No se pudo calcular el precio de envío');
      }

      const data = res.data;
      console.log("Shipping costs data:", data);

      setShippingCostSucursal(data.paqarClasico?.aSucursal ?? null);
      setShippingCostDomicilio(data.paqarClasico?.aDomicilio ?? null);

      // Reset selection when new costs are fetched
      setSelectedShippingOption('');
      setFinalShippingCost(0);
    } catch (error) {
      setShippingCostSucursal(null);
      setShippingCostDomicilio(null);
      setSelectedShippingOption('');
      setFinalShippingCost(0);
      toast.error(
        "Error al obtener los costos de envío. Por favor, intente nuevamente."
      );
    }
  };

  const handleShippingOptionChange = (value: string) => {
    setSelectedShippingOption(value);

    switch (value) {
      case "sucursal":
        setFinalShippingCost(shippingCostSucursal || 0);
        break;
      case "domicilio":
        setFinalShippingCost(shippingCostDomicilio || 0);
        break;
      case "retiro":
        setFinalShippingCost(0);
        break;
      default:
        setFinalShippingCost(0);
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-4">
      {/* Delivery Calculator */}
      <Card className="mt-6 bg-white dark:bg-gray-800">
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
              <Select value={provincia} onValueChange={setProvincia}>
                <SelectTrigger className="w-[240px]" aria-label="Elegir provincia">
                  <SelectValue placeholder="Seleccionar provincia" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PROVINCE_NAMES).map(([code, name]) => (
                    <SelectItem key={code} value={code}>
                      {name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                id="postal-code"
                type="number"
                placeholder="CP"
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="flex-1 min-w-[50px]"
              />
              <Button variant="outline" onClick={() => fetchShippingCosts()} aria-label="Obtener costos">
                <SearchCheckIcon />
              </Button>
            </div>

            {/* Show shipping costs */}
            {shippingCostSucursal && shippingCostDomicilio && (
              <div className="space-y-3 pt-3 border-t">
                <Label className="text-sm font-medium">
                  Seleccione método de envío:
                </Label>

                <RadioGroup
                  value={selectedShippingOption}
                  onValueChange={handleShippingOptionChange}
                  className="space-y-2"
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="sucursal" id="sucursal" />
                    <Label
                      htmlFor="sucursal"
                      className="flex items-center gap-2 cursor-pointer flex-1"
                    >
                      <Store className="h-4 w-4" />
                      <span>Envío a Sucursal</span>
                      <span className="ml-auto font-semibold">
                        ${shippingCostSucursal.toFixed(2)}
                      </span>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="domicilio" id="domicilio" />
                    <Label
                      htmlFor="domicilio"
                      className="flex items-center gap-2 cursor-pointer flex-1"
                    >
                      <Home className="h-4 w-4" />
                      <span>Envío a Domicilio</span>
                      <span className="ml-auto font-semibold">
                        ${shippingCostDomicilio.toFixed(2)}
                      </span>
                    </Label>
                  </div>

                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="retiro" id="retiro" />
                    <Label
                      htmlFor="retiro"
                      className="flex items-center gap-2 cursor-pointer flex-1"
                    >
                      <MapPin className="h-4 w-4" />
                      <span>Retiro en Local</span>
                      <span className="ml-auto font-semibold text-green-600">
                        Gratis
                      </span>
                    </Label>
                  </div>
                </RadioGroup>

                {selectedShippingOption && (
                  <div className="pt-3 border-t">
                    <Label className="text-sm font-medium flex items-center justify-between">
                      <span>Costo de envío seleccionado:</span>
                      <span className="text-lg font-bold">
                        ${finalShippingCost.toFixed(2)}
                      </span>
                    </Label>
                  </div>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default ShippingCost;
