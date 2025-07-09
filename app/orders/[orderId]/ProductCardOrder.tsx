"use client"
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

export default function ProductCardOrder({ item }: { item: OrderItem }) {
    return (
        <div
            key={item.id}
            className="flex items-center gap-4 p-4 bg-accent rounded-lg border"
        >
            <CldImage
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
    )
}