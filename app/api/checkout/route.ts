// app/api/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { MercadoPagoConfig, Preference } from 'mercadopago';

const mercadopago = new MercadoPagoConfig({
    accessToken: process.env.MP_ACCESS_TOKEN!,
});

export async function POST(req: NextRequest) {
    const body = await req.json();

    try {
        const preference = await new Preference(mercadopago).create({
            body: {
                items: body.items,
                back_urls: {
                    success: 'http://localhost:3000/checkout/success',
                    failure: 'http://localhost:3000/checkout/failure',
                    pending: 'http://localhost:3000/checkout/pending',
                },
            }
        });
        return NextResponse.json({ init_point: preference.init_point! });
    } catch (error) {
        console.error('Error creando preferencia:', error);
        return NextResponse.json({ error: 'Error al generar la preferencia' }, { status: 500 });
    }
}



