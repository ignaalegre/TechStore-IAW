import { PersonalInfoFields } from "./PersonalInfoFields";
import ShippingClientPart from "./ShippingClientPart";
import { ShippingFormWrapper } from "./ShippingFormWrapper";

export const metadata = {
  title: "TechStore - Datos de envío",
  description: "Completá tu información para el envío del pedido",
};

export default function ShippingPage() {
  return (
    <ShippingFormWrapper>
      <PersonalInfoFields />
      <ShippingClientPart />
    </ShippingFormWrapper>
  );
}