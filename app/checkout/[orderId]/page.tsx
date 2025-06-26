// app/checkout/[orderId]/page.tsx

import { notFound } from 'next/navigation';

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
  createdAt: string;
  user: {
    email: string;
  };
  items: OrderItem[];
};

export default async function CheckoutPage({ params }: { params: Promise<{ orderId: string }> }) {
  const orderId = (await params).orderId;

  const res = await fetch(`${process.env.BASE_URL}/api/order/${orderId}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    return (
      <main className="max-w-3xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold text-red-600">Pedido no encontrado</h1>
        <p className="mt-2 text-gray-600">
          No pudimos encontrar un pedido con el ID #{orderId}.
        </p>
      </main>
    );
  }

  if (!res.ok) {
    return (
      <main className="max-w-3xl mx-auto p-6 text-center">
        <h1 className="text-2xl font-bold text-red-600">Error</h1>
        <p className="mt-2 text-gray-600">
          Ocurrió un error al obtener la información del pedido.
        </p>
      </main>
    );
  }

  const order: Order = await res.json();

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Pedido #{order.id}</h1>

      <p className="mb-2">📧 Cliente: <strong>{order.user?.email}</strong></p>
      <p className="mb-2">📦 Estado: <strong>{order.status}</strong></p>
      <p className="mb-4 text-sm text-gray-500">🕒 Creado: {new Date(order.createdAt).toLocaleString()}</p>

      <h2 className="text-xl font-semibold mt-6 mb-2">Productos:</h2>
      <ul className="divide-y divide-gray-200">
        {order.items.map((item) => (
          <li key={item.id} className="py-4 flex items-center gap-4">
            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-16 h-16 object-cover rounded"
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
    </main>
  );
}
