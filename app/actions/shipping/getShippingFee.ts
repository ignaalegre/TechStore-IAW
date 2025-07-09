'use server';

import { getShippingFeeSchema } from "@/lib/validators/getShippingFeeSchema";

export async function getShippingFee(params: unknown) {
    const parse = getShippingFeeSchema.safeParse(params);

    if (!parse.success) {
        return {
            success: false,
            error: 'Parámetros inválidos',
        };
    }

    const { cpOrigen, cpDestino, provinciaOrigen, provinciaDestino } = parse.data;

    const apiKey = process.env.X_RAPID_API_KEY;
    if (!apiKey) {
        console.error("Falta la variable de entorno X_RAPID_API_KEY");
        return {
            success: false,
            error: 'Error interno del servidor',
        };
    }

    const url = `https://correo-argentino1.p.rapidapi.com/calcularPrecio?cpOrigen=${cpOrigen}&cpDestino=${cpDestino}&provinciaOrigen=${provinciaOrigen}&provinciaDestino=${provinciaDestino}&peso=10`;

    const options = {
        method: 'GET',
        headers: {
            'x-rapidapi-key': apiKey,
            'x-rapidapi-host': 'correo-argentino1.p.rapidapi.com',
        },
    };

    try {
        const response = await fetch(url, options);
        const result = await response.json(); // o .text() si la API no devuelve JSON
        return {
            success: true,
            data: result,
        };
    } catch (error) {
        console.error('Error al obtener datos de Correo Argentino:', error);
        return {
            success: false,
            error: 'Error al obtener datos',
        };
    }
}