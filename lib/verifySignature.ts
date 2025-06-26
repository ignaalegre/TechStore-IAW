import crypto from 'crypto';
import { NextRequest } from 'next/server';

export async function verifySignature(xSignature: String, xRequestId: String, body: any): Promise<boolean> {
    const parts = xSignature.split(',');

    let ts: string | undefined;
    let hash: string | undefined;

    parts.forEach(part => {
        const [key, value] = part.split('=').map(s => s.trim());
        if (key === 'ts') {
            ts = value;
        } else if (key === 'v1') {
            hash = value;
        }
    });

    if (!ts || !hash) return false;

    // Obtener el cuerpo como JSON para extraer `data.id`
    let dataID: string | undefined;
    try {
        dataID = body?.data?.id;
    } catch (e) {
        return false;
    }

    if (!dataID) return false;

    const secret = process.env.MERCADO_PAGO_WEBHOOK_SECRET!!;

    const manifest = `id:${dataID};request-id:${xRequestId};ts:${ts};`;

    const hmac = crypto.createHmac('sha256', secret);
    hmac.update(manifest);
    const sha = hmac.digest('hex');

    return sha === hash;
}