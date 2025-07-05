import { getOrdersByUserId } from '@/app/actions/orders/getOrdersByUserId';

type OrderItem = {
    id: number;
    quantity: number;
    product: {
        name: string;
        price: number;
        image: string;
    };
};

type Order = {
    id: number;
    status: string;
    createdAt: Date;
    items: OrderItem[];
};

export default async function UserOrdersPage({ params }: { params: Promise<{ userId: string }> }) {
    const { userId } = await params;
    const result = await getOrdersByUserId(userId);

    if ('error' in result) {
        return (
            <main className="max-w-3xl mx-auto p-6 text-center">
                <h1 className="text-2xl font-bold text-red-600">Error</h1>
                <p className="mt-2 text-gray-600">
                    {result.status === 403
                        ? 'No tenés permiso para ver estos pedidos.'
                        : 'Ocurrió un error al obtener los pedidos del usuario.'}
                </p>
            </main>
        );
    }

    const orders: Order[] = result.data;

    return (
        <main className="max-w-3xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Mis Pedidos</h1>

            {orders.length === 0 ? (
                <p className="text-gray-600">No hay pedidos aún.</p>
            ) : (
                <ul className="space-y-6">
                    {orders.map((order) => (
                        <li key={order.id} className="border rounded p-4 shadow">
                            <h2 className="font-semibold">Pedido #{order.id}</h2>
                            <p className="text-sm text-gray-500">
                                Estado: <strong>{order.status}</strong> · Creado: {new Date(order.createdAt).toLocaleString()}
                            </p>
                            <ul className="mt-2 divide-y divide-gray-200">
                                {order.items.map((item) => (
                                    <li key={item.id} className="py-2 flex gap-4 items-center">
                                        <img
                                            src={item.product.image}
                                            alt={item.product.name}
                                            className="w-12 h-12 object-cover rounded"
                                        />
                                        <div>
                                            <p className="font-medium">{item.product.name}</p>
                                            <p className="text-sm text-gray-600">
                                                Cantidad: {item.quantity} · Precio unitario: ${item.product.price.toFixed(2)}
                                            </p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}