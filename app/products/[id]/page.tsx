import { getProductById } from '@/app/actions/getProductById';
import { notFound } from 'next/navigation';
import ProductDetailClient from './ProductDetailClient';

export default async function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const result = await getProductById((await params).id);

    if ('error' in result) {
        return notFound(); // Muestra automáticamente la página 404
    }

    return <ProductDetailClient product={result.data} />;
}