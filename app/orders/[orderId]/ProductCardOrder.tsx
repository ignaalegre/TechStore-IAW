"use client";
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
            className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-accent rounded-lg border"
        >
            <CldImage
                src={item.product.image}
                alt={item.product.name}
                width={64}
                height={64}
                className="w-20 h-20 sm:w-16 sm:h-16 object-cover rounded self-center sm:self-auto"
            />
            <div className="flex-1 w-full">
                <h3 className="font-semibold text-foreground text-base sm:text-lg mb-1">
                    {item.product.name}
                </h3>
                <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                    <span className="bg-background px-2 py-1 rounded border">
                        Cantidad: {item.quantity}
                    </span>
                    <span className="bg-background px-2 py-1 rounded border">
                        ${item.product.price.toFixed(2)} c/u
                    </span>
                </div>
            </div>
            <div className="text-right sm:text-right w-full sm:w-auto">
                <p className="text-lg font-bold text-foreground">
                    ${(item.product.price * item.quantity).toFixed(2)}
                </p>
            </div>
        </div>
    );
}
