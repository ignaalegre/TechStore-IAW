"use client";

import type React from "react";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MapPin,
  Phone,
  Home,
  Building2,
  Store,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { handleSubmit } from "./handleSubmit";
import { toast } from "react-hot-toast";

const ARGENTINA_PROVINCES = [
  { label: "Buenos Aires", code: "AR-B" },
  { label: "Catamarca", code: "AR-K" },
  { label: "Chaco", code: "AR-H" },
  { label: "Chubut", code: "AR-U" },
  { label: "Ciudad Autónoma de Buenos Aires", code: "AR-C" },
  { label: "Córdoba", code: "AR-X" },
  { label: "Corrientes", code: "AR-W" },
  { label: "Entre Ríos", code: "AR-E" },
  { label: "Formosa", code: "AR-P" },
  { label: "Jujuy", code: "AR-Y" },
  { label: "La Pampa", code: "AR-L" },
  { label: "La Rioja", code: "AR-F" },
  { label: "Mendoza", code: "AR-M" },
  { label: "Misiones", code: "AR-N" },
  { label: "Neuquén", code: "AR-Q" },
  { label: "Río Negro", code: "AR-R" },
  { label: "Salta", code: "AR-A" },
  { label: "San Juan", code: "AR-J" },
  { label: "San Luis", code: "AR-D" },
  { label: "Santa Cruz", code: "AR-Z" },
  { label: "Santa Fe", code: "AR-S" },
  { label: "Santiago del Estero", code: "AR-G" },
  { label: "Tierra del Fuego", code: "AR-V" },
  { label: "Tucumán", code: "AR-T" },
];

const SHIPPING_OPTIONS = [
  { value: "retiro-local", label: "Retiro en Local", icon: Store },
  { value: "domicilio", label: "A Domicilio", icon: Home },
  { value: "sucursal", label: "A Sucursal", icon: Building2 },
];

const fetchShippingCosts = async (postalCode: string, provinceCode: string) => {
  if (!postalCode || !provinceCode || postalCode.length !== 4) {
    throw new Error(
      "Por favor, seleccione una provincia y un código postal válido de 4 dígitos."
    );
  }

  try {
    const response = await fetch(
      `api/correoArgentino?cpOrigen=8000&cpDestino=${postalCode}&provinciaOrigen=AR-B&provinciaDestino=${provinceCode}`
    );

    if (!response.ok) {
      throw new Error(`Error del servidor: ${response.status}`);
    }

    const data = await response.json();

    if (!data.paqarClasico) {
      throw new Error("Datos de envío no disponibles para esta ubicación.");
    }

    return {
      sucursal: data.paqarClasico.aSucursal || 0,
      domicilio: data.paqarClasico.aDomicilio || 0,
    };
  } catch (error) {
    console.error("Shipping fetch error:", error);
    throw error;
  }
};

export default function ShippingPage() {
  const searchParams = useSearchParams();
  const [provincia, setProvincia] = useState(searchParams.get("pr") ?? "");
  const [codigoPostal, setCodigoPostal] = useState(
    searchParams.get("cp") ?? ""
  );
  const [shippingMethod, setShippingMethod] = useState("");
  const [shippingFee, setShippingFee] = useState(0);
  const [sucursalFee, setSucursalFee] = useState(0);
  const [domicilioFee, setDomicilioFee] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [showWarning, setShowWarning] = useState(true);

  // Resetea el shipping method y shippingFee si la provincia o código postal cambian
  useEffect(() => {
    if (
      shippingMethod &&
      (shippingMethod === "domicilio" || shippingMethod === "sucursal")
    ) {
      setShippingMethod("");
      setShippingFee(0);
      setShowWarning(true);
      setError("");
      toast.error(
        "Por favor, seleccione nuevamente el método de envío debido al cambio de ubicación."
      );
    }
  }, [provincia, codigoPostal]);

  useEffect(() => {
    const handleShippingMethodChange = async () => {
      setError("");
      setShowWarning(false);

      if (shippingMethod === "retiro-local") {
        setShippingFee(0);
        return;
      }

      if (shippingMethod === "domicilio" || shippingMethod === "sucursal") {
        if (!provincia || !codigoPostal) {
          setError(
            "Por favor, complete la provincia y código postal antes de seleccionar el método de envío."
          );
          setShippingMethod("");
          setShowWarning(true);
          return;
        }

        setIsLoading(true);
        try {
          const costs = await fetchShippingCosts(codigoPostal, provincia);
          setSucursalFee(costs.sucursal);
          setDomicilioFee(costs.domicilio);

          if (shippingMethod === "domicilio") {
            setShippingFee(costs.domicilio);
          } else if (shippingMethod === "sucursal") {
            setShippingFee(costs.sucursal);
          }

          toast.success("Costos de envío actualizados correctamente.");
        } catch (error) {
          const errorMessage =
            error instanceof Error
              ? error.message
              : "Error al obtener los costos de envío. Por favor, intente nuevamente.";
          setError(errorMessage);
          setShippingMethod("");
          setShippingFee(0);
          setShowWarning(true);
          toast.error(errorMessage);
        } finally {
          setIsLoading(false);
        }
      }
    };

    if (shippingMethod) {
      handleShippingMethodChange();
    }
  }, [shippingMethod, provincia, codigoPostal]);

  // Muestra alerta de advertencia si no se ha seleccionado un método de envío
  // y actualiza el estado al cambiar el método de envío
  useEffect(() => {
    setShowWarning(!shippingMethod);
  }, [shippingMethod]);

  const handleProvinceChange = (value: string) => {
    setProvincia(value);
  };

  const handlePostalCodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCodigoPostal(e.target.value);
  };

  const handleShippingMethodSelect = (value: string) => {
    if (isLoading) return;
    setShippingMethod(value);
  };

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-3xl font-light dark:text-white font-mono flex items-center justify-center gap-2">
              <MapPin className="h-8 w-8 text-blue-600" />
              Datos Personales y Envío
            </CardTitle>
            <p className="text-muted-foreground mt-2">
              Complete sus datos para continuar con el checkout
            </p>
          </CardHeader>

          <CardContent className="space-y-6">
            <form action={handleSubmit} className="space-y-6">
              {/* Esta hidden porque necesito el input pero no me gusta como se ve, se guarda el valor pero se muestra con otro componente*/}
              <input type="hidden" name="provincia" value={provincia} />
              <input type="hidden" name="postalCode" value={codigoPostal} />
              <input
                type="hidden"
                name="shippingMethod"
                value={shippingMethod}
              />

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white border-b pb-2">
                  Información Personal
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="address" className="text-sm font-medium">
                      Dirección Completa
                    </Label>
                    <Input
                      id="address"
                      name="address"
                      type="text"
                      placeholder="Ej: Av. Corrientes 1234, Piso 5, Depto A"
                      required
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label
                      htmlFor="phone"
                      className="text-sm font-medium flex items-center gap-1"
                    >
                      <Phone className="h-4 w-4" />
                      Teléfono
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="Ej: +54 11 1234-5678"
                      required
                      className="h-11"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-sm font-medium">
                      Ciudad
                    </Label>
                    <Input
                      id="city"
                      name="city"
                      type="text"
                      placeholder="Ej: Buenos Aires"
                      required
                      className="h-11"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="provincia" className="text-sm font-medium">
                      Provincia
                    </Label>
                    <Select
                      value={provincia}
                      onValueChange={handleProvinceChange}
                      required
                    >
                      <SelectTrigger className="gap-4 h-11">
                        <SelectValue placeholder="Seleccionar provincia" />
                      </SelectTrigger>
                      <SelectContent>
                        {ARGENTINA_PROVINCES.map((province) => (
                          <SelectItem key={province.code} value={province.code}>
                            {province.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="postalCode" className="text-sm font-medium">
                      Código Postal
                    </Label>
                    <Input
                      id="postalCode"
                      type="text"
                      placeholder="Ej: 1001"
                      value={codigoPostal}
                      onChange={handlePostalCodeChange}
                      required
                      className="h-11"
                      maxLength={4}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white border-b pb-2">
                  Método de Envío
                </h3>

                {showWarning && (
                  <Alert className="border-muted-foreground bg-accent">
                    <AlertTriangle className="h-4 w-4 " />
                    <AlertDescription className="text-grey-900 dark:text-white">
                      Por favor, seleccione un método de envío para continuar.
                    </AlertDescription>
                  </Alert>
                )}

                {error && (
                  <Alert className="border-muted-foreground bg-accent">
                    <AlertTriangle className="h-4 w-4 " />
                    <AlertDescription className="text-grey-900 dark:text-white">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {SHIPPING_OPTIONS.map((option) => {
                    const Icon = option.icon;
                    const isSelected = shippingMethod === option.value;
                    const isDisabled =
                      isLoading &&
                      (option.value === "domicilio" ||
                        option.value === "sucursal");

                    return (
                      <div
                        key={option.value}
                        className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all hover:bg-gray-50 dark:hover:bg-gray-800 ${
                          isSelected
                            ? "border-blue-500 bg-blue-50 dark:bg-blue-950/20"
                            : "border-gray-200 dark:border-gray-700"
                        } ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
                        onClick={() =>
                          !isDisabled &&
                          handleShippingMethodSelect(option.value)
                        }
                      >
                        <div className="flex flex-col items-center text-center space-y-2">
                          {isLoading &&
                          isSelected &&
                          (option.value === "domicilio" ||
                            option.value === "sucursal") ? (
                            <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
                          ) : (
                            <Icon
                              className={`h-8 w-8 ${
                                isSelected
                                  ? "text-blue-600"
                                  : "text-muted-foreground"
                              }`}
                            />
                          )}
                          <span
                            className={`text-sm ${
                              isSelected
                                ? "text-blue-700 dark:text-blue-300 font-semibold"
                                : "text-muted-foreground"
                            }`}
                          >
                            {option.label}
                          </span>
                          {isSelected &&
                            option.value === "domicilio" &&
                            domicilioFee > 0 && (
                              <span className="text-xs text-blue-600 font-medium">
                                ${domicilioFee.toFixed(2)}
                              </span>
                            )}
                          {isSelected &&
                            option.value === "sucursal" &&
                            sucursalFee > 0 && (
                              <span className="text-xs text-blue-600 font-medium">
                                ${sucursalFee.toFixed(2)}
                              </span>
                            )}
                          {isSelected && option.value === "retiro-local" && (
                            <span className="text-xs text-green-600 font-medium">
                              Gratis
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Esta hidden xq necesito la logica pero no me gusta como se ve el input */}
              <input type="hidden" name="shippingFee" value={shippingFee} />

              {shippingMethod && !showWarning && (
                <div className="space-y-2">
                  <Label className="text-sm font-medium">Costo de Envío</Label>
                  <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                    <div className="flex items-center gap-3">
                      {shippingMethod === "retiro-local" && (
                        <Store className="h-5 w-5 text-green-600" />
                      )}
                      {shippingMethod === "domicilio" && (
                        <Home className="h-5 w-5 text-blue-600" />
                      )}
                      {shippingMethod === "sucursal" && (
                        <Building2 className="h-5 w-5 text-blue-600" />
                      )}
                      <div>
                        <p className="font-medium text-gray-900 dark:text-gray-100">
                          {
                            SHIPPING_OPTIONS.find(
                              (opt) => opt.value === shippingMethod
                            )?.label
                          }
                        </p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {shippingMethod === "retiro-local"
                            ? "Sin costo adicional"
                            : `Código Postal: ${codigoPostal}`}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-lg font-bold ${
                          shippingFee === 0 ? "text-green-600" : "text-blue-600"
                        }`}
                      >
                        {shippingFee === 0
                          ? "GRATIS"
                          : `$${shippingFee.toFixed(2)}`}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        ARS
                      </p>
                    </div>
                  </div>
                </div>
              )}

              <Label className="block text-sm font-bold border-2 p-4 rounded-2xl mx-auto text-center w-full">
                El envío es gratis para compras mayores a $500,000.
              </Label>
              <div className="pt-6">
                <Button
                  type="submit"
                  disabled={!shippingMethod || isLoading}
                  className="w-full h-12 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:scale-102 transition-transform duration-200"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Calculando costos...
                    </>
                  ) : (
                    "Continuar al Pago"
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
