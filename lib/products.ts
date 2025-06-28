export type Product = {
    id: number;
    name: string;
    manufacturer: string;
    model: string;
    categoryId: number;
    description: string;
    price: number;
    discount?: number; // Optional discount percentage

    image: string[]

    longDescription?: string; // Optional long description for detailed view
    stock?: number; // Optional stock quantity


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
        image: ["/exampleProducts/mouse.jpg"],
        longDescription: 'The Logitech G502 HERO is a high-performance gaming mouse designed for gamers who demand precision and speed. It features a HERO sensor with up to 16,000 DPI, customizable RGB lighting, and programmable buttons for an enhanced gaming experience. It also has adjustable weights for personalized comfort and control during long gaming sessions.',
        stock: 150, // Example stock quantity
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
        image: ['/exampleProducts/teclado.png'],
        longDescription: 'The Corsair K95 RGB Platinum is a premium mechanical gaming keyboard featuring Cherry MX switches, customizable RGB backlighting, and dedicated macro keys for an optimized gaming experience. It also includes a detachable wrist rest for added comfort during long gaming sessions.',
        stock: 75, // Example stock quantity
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
        image: ['/exampleProducts/headset.jpg'],
        longDescription: 'The SteelSeries Arctis 7 is a wireless gaming headset with high-quality sound, a comfortable design, and a retractable noise-canceling microphone, perfect for long gaming sessions. It features DTS Headphone:X v2.0 surround sound for an immersive audio experience and a long-lasting battery life of up to 24 hours.',
        stock: 100, // Example stock quantity
    },
    {
        id: 4,
        name: 'Gaming Monitor',
        manufacturer: 'ASUS',
        model: 'VG248QG',
        categoryId: 4,
        description: '24” Full HD gaming monitor with 165Hz refresh rate.',
        price: 199.99,
        image: ['/exampleProducts/monitor.webp'],
        longDescription: 'The ASUS VG248QG is a 24-inch Full HD gaming monitor with a 165Hz refresh rate and 0.5ms response time, providing smooth visuals and reduced motion blur for an immersive gaming experience. It also features NVIDIA G-SYNC compatibility for tear-free gaming and multiple connectivity options including DisplayPort, HDMI, and DVI-D. It has an ergonomic design with height, tilt, swivel, and pivot adjustments for comfortable viewing angles. ',
        stock: 50, // Example stock quantity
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
        image: ['/exampleProducts/gpu.jpg'],
        longDescription: 'The NVIDIA RTX 4070 Ti is a high-performance graphics card designed for gamers and content creators. It features advanced ray tracing capabilities, AI-enhanced graphics, and support for the latest gaming technologies.     It comes with 12GB of GDDR6X memory, providing exceptional performance for 4K gaming and real-time ray tracing. The card also supports NVIDIA DLSS technology for improved frame rates and visual fidelity in supported games. It has a sleek design with customizable RGB lighting and is built with NVIDIA\'s latest architecture for optimal performance and efficiency. ',
        stock: 30, // Example stock quantity
    },
    {
        id: 6,
        name: 'Gaming Chair',
        manufacturer: 'Secretlab',
        model: 'Titan Evo 2022',
        categoryId: 6,
        description: 'Ergonomic gaming chair with adjustable lumbar support.',
        price: 429.99,
        image: ['/exampleProducts/chair.jpg'],
        stock: 20, // Example stock quantity
        longDescription: 'The Secretlab Titan Evo 2022 is a premium gaming chair designed for comfort and support during long gaming sessions. It features an ergonomic design with adjustable lumbar support, a multi-tilt mechanism, and high-quality materials for durability. The chair is available in various colors and finishes, allowing for customization to match your gaming setup. It also includes a memory foam head pillow and a magnetic memory foam lumbar pillow for added comfort. The chair is built to accommodate users of different sizes and weights, with a weight capacity of up to 290 lbs (130 kg).',
    },
    {
        id: 7,
        name: 'External SSD',
        manufacturer: 'Samsung',
        model: 'T7 1TB',
        categoryId: 7,
        description: 'Portable high-speed SSD for storage expansion.',
        price: 129.99,
        image: ['/exampleProducts/external-ssd.jpg'],
        longDescription: 'The Samsung T7 1TB External SSD is a portable storage solution that offers high-speed data transfer rates of up to 1050 MB/s. It features a sleek and durable design with a shock-resistant aluminum casing, making it ideal for on-the-go use. The T7 is compatible with various devices including PCs, Macs, and gaming consoles, and supports USB 3.2 Gen 2 for fast connectivity. It also includes software for password protection and data encryption to keep your files secure.',
        
    },
];

