'use client';

import { products } from '@/lib/products';
import { useParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function ProductDetailPage() {
    const { id } = useParams();
    const product = products.find(p => p.id === id);
    const { addToCart } = useCart();

    if (!product) {
        return <div className="p-8">Product not found</div>;
    }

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
                onClick={() => addToCart({ ...product, quantity: 1 })}
                className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
            >
                Add to Cart
            </button>
        </div>
    );
}