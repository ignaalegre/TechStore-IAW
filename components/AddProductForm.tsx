'use client';

import { createProduct } from '@/app/actions/products/createProduct';
import { Category } from '@prisma/client';
import { useState } from 'react';

export default function AddProductForm({ categories }: { categories: Category[] }) {
    const [message, setMessage] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const res = await createProduct(formData);

        if ('error' in res) {
            setMessage(`❌ ${res.error}`);
        } else {
            setMessage('✅ Producto agregado exitosamente');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-4">
            <input name="name" placeholder="Nombre" required className="w-full border p-2" />
            <input name="manufacturer" placeholder="Fabricante" required className="w-full border p-2" />
            <input name="model" placeholder="Modelo" required className="w-full border p-2" />
            <textarea name="description" placeholder="Descripción" required className="w-full border p-2" />
            <input name="price" type="number" step="0.01" placeholder="Precio" required className="w-full border p-2" />
            <input name="image" placeholder="URL de imagen" required className="w-full border p-2" />

            <select name="categoryId" required className="w-full border p-2">
                <option value="">Seleccioná una categoría</option>
                {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                        {cat.name}
                    </option>
                ))}
            </select>

            <button type="submit" className="bg-black text-white px-4 py-2">Agregar producto</button>

            {message && <p className="mt-2 text-sm">{message}</p>}
        </form>
    );
}
