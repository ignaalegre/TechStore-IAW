export type Product = {
    id: number;
    name: string;
    manufacturer: string;
    model: string;
    categoryId: number;
    description: string;
    price: number;
    discount?: number; // Optional discount percentage

    image: string;

};

//Datos hardcodeados de productos para pruebas.
export const products: Product[] = [
    {
        id: 1,
        name: 'Gaming Mouse Logitech G502X Hero Wireless KDA',
        manufacturer: 'Logitech',
        model: 'G502 HERO',
        categoryId: 1,
        description: 'High precision RGB mouse for gaming.',
        price: 59.99,
        discount: 10, // 10% discount
        image: "/exampleProducts/mouse.jpg",
    },
    {
        id: 2,
        name: 'Mechanical Keyboard',
        manufacturer: 'Corsair',
        model: 'K95 RGB Platinum',
        categoryId: 2,
        description: 'Tactile keys and customizable RGB lights.',
        price: 89.99,
        discount: 15, // 15% discount
        image: '/exampleProducts/teclado.png',
    },
    {
        id: 3,
        name: 'Gaming Headset',
        manufacturer: 'SteelSeries',
        model: 'Arctis 7',
        categoryId: 3,
        description: 'Surround sound and noise cancellation mic.',
        price: 79.99,
        discount: 20, // 20% discount
        image: '/exampleProducts/headset.jpg',
    },
    {
        id: 4,
        name: 'Gaming Monitor',
        manufacturer: 'ASUS',
        model: 'VG248QG',
        categoryId: 4,
        description: '24” Full HD gaming monitor with 165Hz refresh rate.',
        price: 199.99,
        image: '/exampleProducts/monitor.webp',
    },
    {
        id: 5,
        name: 'Graphics Card',
        manufacturer: 'NVIDIA',
        model: 'RTX 4070 Ti',
        categoryId: 5,
        description: 'High performance GPU for modern gaming.',
        price: 749.99,
        discount: 5, // 5% discount
        image: '/exampleProducts/gpu.jpg',
    },
    {
        id: 6,
        name: 'Gaming Chair',
        manufacturer: 'Secretlab',
        model: 'Titan Evo 2022',
        categoryId: 6,
        description: 'Ergonomic gaming chair with adjustable lumbar support.',
        price: 429.99,
        image: '/exampleProducts/chair.jpg',
    },
    {
        id: 7,
        name: 'External SSD',
        manufacturer: 'Samsung',
        model: 'T7 1TB',
        categoryId: 7,
        description: 'Portable high-speed SSD for storage expansion.',
        price: 129.99,
        image: '/exampleProducts/external-ssd.jpg',
    },
];