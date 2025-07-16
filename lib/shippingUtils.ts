import { Building2, Home, Store } from "lucide-react";

export const PRECIO_ENVIO_GRATIS = 500000;

export const ARGENTINA_PROVINCES = [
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

export const SHIPPING_OPTIONS = [
  { value: "retiro-local", label: "Retiro en Local", icon: Store },
  { value: "domicilio", label: "A Domicilio", icon: Home },
  { value: "sucursal", label: "A Sucursal", icon: Building2 },
];