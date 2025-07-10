import { getShippingFee } from "../app/actions/shipping/getShippingFee";

export const fetchShippingCosts = async (postalCode: string, provinceCode: string) => {
  if (!postalCode || !provinceCode || postalCode.length !== 4) {
    throw new Error(
      "Por favor, seleccione una provincia y un código postal válido de 4 dígitos."
    );
  }

  try {
    const res = await getShippingFee({
      cpOrigen: "8000",
      cpDestino: postalCode,
      provinciaOrigen: "AR-B",
      provinciaDestino: provinceCode,
    });

    if (!res.success) {
      throw new Error(res.error || "No se pudo calcular el precio de envío.");
    }

    const data = res.data;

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