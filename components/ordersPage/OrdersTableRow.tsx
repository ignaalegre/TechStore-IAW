"use client"
import React, { useState } from "react";
import { TableCell, TableRow } from "../ui/table";
import { Order, OrderItem, Product, ShippingDetails } from "@prisma/client";
import { Button } from "../ui/button";
import { ChevronDown, ChevronRight } from "lucide-react";
import ExpandedRow from "./ExpandedRow";
import { Badge } from "../ui/badge";

type FullOrder = Order & {
    items: (OrderItem & {
        product: Product;
    })[];
    user: {
        id: number;
        name: string;
        surname: string;
        email: string;
    };
    shipping: ShippingDetails;
};


export default function OrdersTableRow({ order }: { order: FullOrder }) {
    const [expanded, setExpanded] = useState<boolean>(false)

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    };

    const getStatusColor = (status: Order["status"]) => {
        switch (status) {
            case "CREATED":
                return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
            case "PENDING":
                return "bg-blue-100 text-blue-800 hover:bg-blue-100";
            case "SUCCESS":
                return "bg-green-100 text-green-800 hover:bg-green-100";
            case "FAILED":
                return "bg-red-100 text-red-800 hover:bg-red-100";
            default:
                return "bg-gray-100 text-gray-800 hover:bg-gray-100";
        }
    };

    return (
        <React.Fragment key={order.id}>
            <TableRow
                key={order.id}
                className="cursor-pointer hover:bg-muted/50"
                onClick={() => setExpanded(!expanded)}
            >
                <TableCell>
                    <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        aria-label={
                            expanded
                                ? "Ocultar detalles de la orden"
                                : "Mostrar detalles de la orden"
                        }
                    >
                        {expanded ? (
                            <ChevronDown className="h-4 w-4" />
                        ) : (
                            <ChevronRight className="h-4 w-4" />
                        )}
                    </Button>
                </TableCell>
                <TableCell className="font-medium">#{order.id}</TableCell>
                <TableCell>
                    <div>
                        <div className="font-medium">
                            {order.user.name} {order.user.surname}
                        </div>
                        <div className="text-sm text-muted-foreground">
                            {order.user.email}
                        </div>
                    </div>
                </TableCell>
                <TableCell className="hidden md:table-cell">
                    {formatDate(order.createdAt.toString())}
                </TableCell>
                <TableCell>
                    <Badge className={getStatusColor(order.status)}>
                        {order.status.charAt(0).toUpperCase() +
                            order.status.slice(1)}
                    </Badge>
                </TableCell>
                <TableCell className="text-right font-medium">
                    {formatCurrency(order.totalPrice)}
                </TableCell>
            </TableRow>
            {expanded && (
                <ExpandedRow order={order} />
            )}
        </React.Fragment>
    )

}