'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/products';

export default function ProductDetailPage() {
    const { id } = useParams();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    useEffect(() => {
        if (!id) return;

        const fetchProduct = async () => {
            try {
                const res = await fetch(`/api/products/${id}`);
                if (!res.ok) throw new Error('Producto no encontrado');
                const data = await res.json();
                setProduct(data);
            } catch (error) {
                console.error('Error al cargar el producto:', error);
                setProduct(null);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) return <div className="p-8">Cargando producto...</div>;
    if (!product) return <div className="p-8">Producto no encontrado</div>;

    return (
        <div className="p-8 max-w-2xl mx-auto">
            <img
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover mb-6 rounded"
            />
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <p className="text-gray-600 mb-4">${product.price.toFixed(2)}</p>
            <p className="mb-6">{product.description}</p>
            <button
                onClick={() =>
                    addToCart({
                        id: product.id.toString(),
                        name: product.name,
                        price: product.price,
                        quantity: 1,
                    })}
                className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
            >
                Agregar al carrito
            </button>
        </div>
    );
}