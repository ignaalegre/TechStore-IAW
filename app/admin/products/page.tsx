import AddProductForm from '@/components/AddProductForm';
import { db } from '@/lib/db';

export default async function AdminProductsPage() {
    const categories = await db.category.findMany({
        select: { id: true, name: true },
    });

    return (
        <main className="p-8">
            <h1 className="text-2xl font-bold mb-4">Agregar nuevo producto</h1>
            <AddProductForm categories={categories} />
        </main>
    );
}