"use server";

import { createShippingDetails } from "@/app/actions/shipping/createShippingDetails";
import { redirect } from "next/navigation";

export async function handleSubmit(formData: FormData) {

  const result = await createShippingDetails(formData);

  if (!result.success) {
    console.error("Errores de validación:", result.errors);
    return;
  }

  redirect(`/checkout/${result.shippingId}`);
}