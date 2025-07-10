"use client"
import { createNotification } from "@/app/actions/notifications/createNotification";
import { updateOrderStatus } from "@/app/actions/orders/updateOrderStatus";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { OrderStatus } from "@prisma/client";
import { useState } from "react";
import toast from "react-hot-toast";

export type FullOrder = {
    id: number;
    orderDate: Date;
    totalPrice: number;
    status: "CREATED" | "SUCCESS" | "PENDING" | "FAILED";
    user: {
        id: number;
        name: string;
        surname: string;
        email: string;
    };
    items: {
        product: {
            id: number;
            name: string;
            manufacturer: string;
            model: string;
            description: string;
            price: number;
            image: string;
            categoryId: number;
        };
    }[];
    shipping: {
        id: number;
        address: string;
        phone: string;
        city: string;
        postalCode: string;
        provincia: string;
        shippingMethod: string;
        shippingFee: number;
    };
};

export function OrderSelectDesktop({ order }: { order: FullOrder }) {
    const [status, setStatus] = useState<OrderStatus>(order.status);

    const handleOrderStatusChange = async (
        id: string,
        newStatus: OrderStatus
    ) => {
        const result = await updateOrderStatus(id, newStatus);

        if (result?.error) {
            toast.error(`Error al actualizar el estado: ${result.error}`);
            return;
        }

        setStatus(newStatus);

        const formData = new FormData();
        formData.append(
            "userId",
            order.user.id.toString() ||
            ""
        );
        formData.append(
            "message",
            `El estado del pedido #${id} ha cambiado a ${newStatus}`
        );
        formData.append("read", "false");
        formData.append("orderId", id);
        createNotification(formData);
        toast.success("Estado del pedido actualizado correctamente");
    };

    return (<>
        <Select
            value={status}
            onValueChange={(value) => {
                handleOrderStatusChange(
                    order.id.toString(),
                    value as OrderStatus
                );
            }}
        >
            <SelectTrigger className="w-[100px] md:w-[130px]" aria-label='Elegir nuevo estado'>
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="CREATED">Creado</SelectItem>
                <SelectItem value="PENDING">Pendiente</SelectItem>
                <SelectItem value="SUCCESS">Exitoso</SelectItem>
                <SelectItem value="FAILED">Fallido</SelectItem>
            </SelectContent>
        </Select>
    </>);
}