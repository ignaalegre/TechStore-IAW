import { CartItem, Product } from "@prisma/client";
import CartItemImage from "./CartItemImage";
import { CartItemControls } from "./CartItemControls";

type FullCartItem = CartItem & {
    product: Product;
};

export default function CartItemComp({ item }: { item: FullCartItem }) {
    const formatPrice = (price: number) => `$${price.toFixed(2)}`;

    return (
        <div
            key={item.productId}
            className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
        >
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-shrink-0">
                    <div className="w-24 h-24 sm:w-20 sm:h-20 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
                        <CartItemImage item={item} />
                    </div>
                </div>

                <div className="flex-grow min-w-0">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
                        <div className="flex-grow">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                                {item.product.name}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-3">
                                {item.product.description}
                            </p>
                            <div className="flex items-center gap-4">
                                <span className="text-lg font-bold text-gray-900 dark:text-gray-100">
                                    {formatPrice(item.product.price)}
                                </span>
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    por unidad
                                </span>
                            </div>
                        </div>

                        <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-4 sm:gap-3">
                            <CartItemControls
                                productId={item.productId}
                                quantity={item.quantity}
                            />
                            <div className="text-right">
                                <div className="text-lg font-bold text-gray-900 dark:text-gray-100">
                                    {formatPrice(item.product.price * item.quantity)}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                    Total
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}