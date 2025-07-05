import { Product } from "@prisma/client";

export type Order = {
    id: number;
    userId: number;
    name: string;
    surname: string;
    email: string;
    address: string;
    phone: string;
    city: string;
    postalCode: string;
    provincia: string;
    shippingMethod: string; // e.g., 'Domicilio', 'Sucursal'
    shippingFee: number;
    totalPrice: number;

    product: Product[];
    orderDate: string; // ISO date string
    status: 'Pendiente' | 'Enviado' | 'Recibido' | 'Cancelado'; // Order status
}

export const orders: Order[] = [
    {
        id: 1,
        userId: 101,
        name: "Juan",
        surname: "Pérez",
        email: "juan.perez@example.com",
        address: "Calle Falsa 123",
        phone: "1134567890",
        city: "Buenos Aires",
        postalCode: "1000",
        provincia: "AR-C",
        shippingMethod: "Domicilio",
        shippingFee: 1500,
        totalPrice: 9500.89,
        product: [],
        orderDate: "2025-06-20T14:30:00Z",
        status: "Pendiente",
    },
    {
        id: 2,
        userId: 102,
        name: "Lucía",
        surname: "Gómez",
        email: "lucia.gomez@example.com",
        address: "Av. Siempreviva 742",
        phone: "1123456789",
        city: "Córdoba",
        postalCode: "5000",
        provincia: "AR-X",
        shippingMethod: "Sucursal",
        shippingFee: 1200,
        totalPrice: 12999.90,
        product: [],
        orderDate: "2025-06-22T10:15:00Z",
        status: "Enviado",
    },
    {
        id: 3,
        userId: 103,
        name: "Marcos",
        surname: "López",
        email: "marcos.lopez@example.com",
        address: "San Martín 456",
        phone: "1145678901",
        city: "Rosario",
        postalCode: "2000",
        provincia: "AR-S",
        shippingMethod: "Domicilio",
        shippingFee: 2000,
        totalPrice: 17249.99,
        product: [],
        orderDate: "2025-06-25T18:45:00Z",
        status: "Recibido",
    },
    {
        id: 4,
        userId: 104,
        name: "Ana",
        surname: "Martínez",
        email: "ana.martinez@example.com",
        address: "Av. del Libertador 999",
        phone: "1167891234",
        city: "La Plata",
        postalCode: "1900",
        provincia: "AR-B",
        shippingMethod: "Sucursal",
        shippingFee: 1000,
        totalPrice: 329.97,
        product: [],
        orderDate: "2025-06-26T11:10:00Z",
        status: "Pendiente",
    },
    {
        id: 5,
        userId: 105,
        name: "Carlos",
        surname: "Fernández",
        email: "carlos.fernandez@example.com",
        address: "Belgrano 555",
        phone: "1176543210",
        city: "Mendoza",
        postalCode: "5500",
        provincia: "AR-M",
        shippingMethod: "Domicilio",
        shippingFee: 1800,
        totalPrice: 879.98,
        product: [],
        orderDate: "2025-06-27T16:00:00Z",
        status: "Enviado",
    },
    {
        id: 6,
        userId: 106,
        name: "Sofía",
        surname: "Ruiz",
        email: "sofia.ruiz@example.com",
        address: "Mitre 800",
        phone: "1187654321",
        city: "San Miguel de Tucumán",
        postalCode: "4000",
        provincia: "AR-T",
        shippingMethod: "Domicilio",
        shippingFee: 2200,
        totalPrice: 1179.98,
        product: [],
        orderDate: "2025-06-28T13:20:00Z",
        status: "Cancelado",
    },
];