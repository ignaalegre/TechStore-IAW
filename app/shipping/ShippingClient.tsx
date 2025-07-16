"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "react-hot-toast";
import { fetchShippingCosts } from "@/lib/fetchShippingCosts";
import { ShippingFormWrapper } from "./ShippingFormWrapper";
import { PersonalInfoFields } from "./PersonalInfoFields";
import { LocationSelector } from "./LocationSelector";
import { ShippingMethodSelector } from "./ShippingMethodSelector";
import { ShippingSummary } from "./ShippingSummary";
import { ShippingSubmitButton } from "./ShippingSubmitButton";

export default function ShippingClient() {
    const searchParams = useSearchParams();
    const [provincia, setProvincia] = useState(searchParams.get("pr") ?? "");
    const [codigoPostal, setCodigoPostal] = useState(searchParams.get("cp") ?? "");
    const [shippingMethod, setShippingMethod] = useState("");
    const [shippingFee, setShippingFee] = useState(0);
    const [sucursalFee, setSucursalFee] = useState(0);
    const [domicilioFee, setDomicilioFee] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");
    const [showWarning, setShowWarning] = useState(true);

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
        const fetchFees = async () => {
            setError("");
            setShowWarning(false);

            if (shippingMethod === "retiro-local") {
                setShippingFee(0);
                return;
            }

            if (!provincia || !codigoPostal) {
                setError("Por favor, complete provincia y código postal.");
                setShippingMethod("");
                setShippingFee(0);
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
                } else {
                    setShippingFee(costs.sucursal);
                }

                toast.success("Costos de envío actualizados.");
            } catch (error) {
                const msg = error instanceof Error ? error.message : "Error al obtener costos de envío.";
                setError(msg);
                setShippingMethod("");
                setShippingFee(0);
                setShowWarning(true);
                toast.error(msg);
            } finally {
                setIsLoading(false);
            }
        };

        if (shippingMethod) fetchFees();
    }, [shippingMethod, provincia, codigoPostal]);

    useEffect(() => {
        setShowWarning(!shippingMethod);
    }, [shippingMethod]);

    return (
        <ShippingFormWrapper provincia={provincia} codigoPostal={codigoPostal} shippingMethod={shippingMethod} shippingFee={shippingFee}>
            <PersonalInfoFields />
            <LocationSelector
                provincia={provincia}
                setProvincia={setProvincia}
                codigoPostal={codigoPostal}
                setCodigoPostal={setCodigoPostal}
            />
            <ShippingMethodSelector
                shippingMethod={shippingMethod}
                domicilioFee={domicilioFee}
                sucursalFee={sucursalFee}
                isLoading={isLoading}
                error={error}
                showWarning={showWarning}
                onSelect={setShippingMethod}
            />
            <ShippingSummary
                shippingMethod={shippingMethod}
                shippingFee={shippingFee}
                codigoPostal={codigoPostal}
            />
            <ShippingSubmitButton
                disabled={!shippingMethod || isLoading}
                isLoading={isLoading}
            />
        </ShippingFormWrapper>
    );
}
