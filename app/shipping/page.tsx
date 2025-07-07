import { createShippingDetails } from '@/app/actions/shipping/createShippingDetails';
import { redirect } from 'next/navigation';

export default function ShippingPage() {
    return (
        <div className="max-w-xl mx-auto py-10 px-4">
            <h1 className="text-2xl font-bold text-center mb-6">Datos de Envío</h1>

            <form
                action={async (formData) => {
                    'use server';
                    const result = await createShippingDetails(formData);

                    if (!result.success) {
                        // Por simplicidad lo mostramos como error de consola (podés redirigir a una página de error también)
                        console.error('Errores de validación:', result.errors);
                        return;
                    }

                    redirect(`/checkout/${result.shippingId}`);
                }}
                className="space-y-4"
            >
                <div>
                    <label className="block text-sm mb-1">Dirección</label>
                    <input
                        type="text"
                        name="address"
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1">Teléfono</label>
                    <input
                        type="text"
                        name="phone"
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1">Ciudad</label>
                    <input
                        type="text"
                        name="city"
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1">Código Postal</label>
                    <input
                        type="text"
                        name="postalCode"
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1">Provincia</label>
                    <input
                        type="text"
                        name="provincia"
                        required
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1">Método de Envío</label>
                    <input
                        type="text"
                        name="shippingMethod"
                        required
                        placeholder="Ej: Estándar, Express..."
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <div>
                    <label className="block text-sm mb-1">Costo de Envío (ARS)</label>
                    <input
                        type="number"
                        name="shippingFee"
                        required
                        step="0.01"
                        defaultValue={1500}
                        className="w-full border px-3 py-2 rounded"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full bg-black text-white py-2 rounded"
                >
                    Continuar al pago
                </button>
            </form>
        </div>
    );
}
