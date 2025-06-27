'use client';

import { useCart } from '@/context/CartContext';
import { Product } from '@/lib/products';

export default function ProductDetailClient({ product }: { product: Product }) {
    const { addToCart } = useCart();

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