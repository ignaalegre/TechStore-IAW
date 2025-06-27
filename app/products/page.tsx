import Link from 'next/link';
import { getAllProducts } from '@/app/actions/getAllProducts';
import { Product } from '@prisma/client';

export default async function ProductsPage() {
    const result = await getAllProducts();

    if ('error' in result) {
        return <div className="p-8">Error: {result.error}</div>;
    }

    const products = result.data;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-6">Nuestros Productos</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {products.map((product: Product) => (
                    <div
                        key={product.id}
                        className="border rounded-lg p-4 shadow hover:shadow-lg transition"
                    >
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-40 object-cover mb-4 rounded"
                        />
                        <h2 className="text-xl font-semibold">{product.name}</h2>
                        <p className="text-gray-600">${product.price.toFixed(2)}</p>
                        <Link
                            href={`/products/${product.id}`}
                            className="text-blue-600 underline mt-2 inline-block"
                        >
                            Ver detalles
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}