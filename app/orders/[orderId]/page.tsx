import { getOrderById } from "@/app/actions/orders/getOrderById";
import { CldImage } from "next-cloudinary";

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
  user: {
    email: string;
  };
  items: OrderItem[];
};

export default async function CheckoutPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const orderId = (await params).orderId;
  const result = await getOrderById(orderId);

  if ("error" in result) {
    if (result.status === 404) {
      return (
        <main className="max-w-3xl mx-auto p-6">
          <div className="bg-card rounded-lg shadow-sm border p-8 text-center">
            <h1 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-3">
              Pedido no encontrado
            </h1>
            <p className="text-muted-foreground">
              No pudimos encontrar un pedido con el ID #{orderId}.
            </p>
          </div>
        </main>
      );
    }
    return (
      <main className="max-w-3xl mx-auto p-6">
        <div className="bg-card rounded-lg shadow-sm border p-8 text-center">
          <h1 className="text-2xl font-bold text-red-600 dark:text-red-400 mb-3">
            Error
          </h1>
          <p className="text-muted-foreground">
            Ocurrió un error al obtener la información del pedido.
          </p>
        </div>
      </main>
    );
  }

  const order: Order = result.data;

  return (
    <main className="max-w-3xl mx-auto p-6 space-y-6">
      <div className="bg-card rounded-lg shadow-sm border p-6">
        <h1 className="text-3xl font-bold text-foreground mb-6">
          Pedido #{order.id}
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">📧</span>
            <div>
              <p className="text-sm text-muted-foreground">Cliente</p>
              <p className="font-semibold text-foreground">
                {order.user.email}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">📦</span>
            <div>
              <p className="text-sm text-muted-foreground">Estado</p>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400">
                {order.status}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-2xl">🕒</span>
            <div>
              <p className="text-sm text-muted-foreground">Creado</p>
              <p className="font-semibold text-foreground">
                {new Date(order.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Products Card */}
      <div className="bg-card rounded-lg shadow-sm border p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
          <span className="text-2xl">🛍️</span>
          Productos
        </h2>

        <div className="space-y-4">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-4 bg-accent rounded-lg border"
            >
              <img
                src={item.product.image}
                alt={item.product.name}
                width={64}
                height={64}
                className="w-16 h-16 object-cover rounded"
              />
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">
                  {item.product.name}
                </h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="bg-background px-2 py-1 rounded border">
                    Cantidad: {item.quantity}
                  </span>
                  <span className="bg-background px-2 py-1 rounded border">
                    ${item.product.price.toFixed(2)} c/u
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-foreground">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="mt-6 pt-4 border-t">
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-foreground">
              Total del pedido:
            </span>
            <span className="text-2xl font-bold text-green-600 dark:text-green-400">
              $
              {order.items
                .reduce(
                  (total, item) => total + item.product.price * item.quantity,
                  0
                )
                .toFixed(2)}
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
