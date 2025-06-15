export type Product = {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
};

export const products: Product[] = [
    {
        id: '1',
        name: 'Gaming Mouse',
        description: 'High precision RGB mouse for gaming.',
        price: 59.99,
        image: '/products/mouse.jpg',
    },
    {
        id: '2',
        name: 'Mechanical Keyboard',
        description: 'Tactile keys and customizable RGB lights.',
        price: 89.99,
        image: '/products/keyboard.jpg',
    },
    {
        id: '3',
        name: 'Gaming Headset',
        description: 'Surround sound and noise cancellation mic.',
        price: 79.99,
        image: '/products/headset.jpg',
    },
];