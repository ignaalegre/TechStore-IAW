import { db } from "@/lib/db";

async function main() {
  // Limpio tablas relacionadas (orden importante por FK)
  await db.order.deleteMany();
  await db.product.deleteMany();
  await db.category.deleteMany();

  console.log("Crear al usuario con email momorelojero@gmail.com para asignarle orders de prueba");

  const user = await db.user.findUnique({
    where: {
      email: "momorelojero@gmail.com",
    },
  });

  if (!user) {
    throw new Error("Debe crearse desde el Server al menos un usuario para ejecutar la seed, asi se le asignan orders de prueba.");
  }

  // Crear categorías
  const categories = [
    {
      id: 1,
      name: "Procesadores",
      slug: "procesadores",
      image: "/HomePageImages/procesadores.avif",
      featured: true,
    },
    {
      id: 2,
      name: "Placas de Video",
      slug: "placas-de-video",
      image: "/HomePageImages/placas-video.webp",
    },
    {
      id: 3,
      name: "Memorias RAM",
      slug: "memorias-ram",
      image: "/HomePageImages/memoria-ram.jpg",
    },
    {
      id: 4,
      name: "Almacenamiento",
      slug: "almacenamiento",
      image: "/HomePageImages/almacenamiento.jpg",
    },
    {
      id: 5,
      name: "Fuentes de alimentación",
      slug: "fuentes-de-alimentacion",
      image: "/HomePageImages/fuente.jpg",
    },
    {
      id: 6,
      name: "Placas Madre",
      slug: "placas-madre",
      image: "/HomePageImages/mobo.jpg",
    },
    {
      id: 7,
      name: "Monitores",
      slug: "monitores",
      image: "/HomePageImages/monitor.jpeg",
    },
    {
      id: 8,
      name: "Perifericos",
      slug: "perifericos",
      image: "/HomePageImages/perifericos.jpg",
    },
    {
      id: 9,
      name: "Refrigeración",
      slug: "refrigeracion",
      image: "/HomePageImages/refrigeracion.avif",
    },
    {
      id: 10,
      name: "Gabinetes",
      slug: "gabinetes",
      image: "/HomePageImages/gabinete.jpg",
    },
  ];

  await Promise.all(categories.map((category) => db.category.create({ data: category })));

  // Crear productos
  const productsData = [
    {
      name: "Procesador AMD Ryzen 5 5600X",
      manufacturer: "AMD",
      model: "Ryzen 5 5600X",
      description: "6 núcleos, 12 hilos, hasta 4.6GHz. Ideal para gaming y productividad.",
      price: 154900,
      image: "productos/mvrejud8pyzjfsrnod2b",
      categoryId: 1,
    },
    {
      name: "Placa de Video NVIDIA RTX 3060 Ti",
      manufacturer: "NVIDIA",
      model: "RTX 3060 Ti",
      description: "8GB GDDR6. Excelente rendimiento para gaming en 1080p y 1440p.",
      price: 459999,
      image: "productos/mvrejud8pyzjfsrnod2b",
      categoryId: 2,
    },
    {
      name: "Memoria RAM Corsair Vengeance RGB Pro 16GB (2x8GB) 3200MHz",
      manufacturer: "Corsair",
      model: "Vengeance RGB Pro 16GB 3200MHz",
      description: "DDR4, CL16, con iluminación RGB. Ideal para setups gamers.",
      price: 89900,
      image: "productos/mvrejud8pyzjfsrnod2b",
      categoryId: 3,
    },
    {
      name: "Disco SSD Kingston NV2 1TB NVMe PCIe 4.0",
      manufacturer: "Kingston",
      model: "NV2 1TB PCIe 4.0",
      description: "Almacenamiento rápido para sistema operativo y juegos.",
      price: 99999,
      image: "productos/mvrejud8pyzjfsrnod2b",
      categoryId: 4,
    },
    {
      name: "Fuente EVGA 600W 80 Plus White",
      manufacturer: "EVGA",
      model: "600W 80 Plus White",
      description: "Fuente de alimentación confiable con certificación 80 Plus.",
      price: 65900,
      image: "productos/mvrejud8pyzjfsrnod2b",
      categoryId: 5,
    },
  ];

  const products = [];
  for (const product of productsData) {
    const p = await db.product.create({ data: product });
    products.push(p);
  }

  const shipping1 = await db.shippingDetails.create({
    data: {
      address: "Villa Nashe",
      phone: "1234567890",
      city: "Nordelta",
      postalCode: "C1000",
      provincia: "Buenos Aires",
      shippingMethod: "Express",
      shippingFee: 500,
    },
  });

  const order1 = await db.order.create({
    data: {
      userId: user.id,
      status: "CREATED",
      totalPrice: products[0].price + products[1].price + shipping1.shippingFee,
      shippingId: shipping1.id,
      items: {
        create: [
          {
            productId: products[0].id,
            quantity: 1,
          },
          {
            productId: products[1].id,
            quantity: 1,
          },
        ],
      },
    },
  });

  const shipping2 = await db.shippingDetails.create({
    data: {
      address: "Antezana 247",
      phone: "1234567890",
      city: "La plata",
      postalCode: "X5000",
      provincia: "Negros Aires",
      shippingMethod: "Standard",
      shippingFee: 300,
    },
  });

  const order2 = await db.order.create({
    data: {
      userId: user.id,
      status: "CREATED",
      totalPrice: products[2].price + shipping2.shippingFee,
      shippingId: shipping2.id,
      items: {
        create: [
          {
            productId: products[2].id,
            quantity: 1,
          },
        ],
      },
    },
  });
    const notification1 = await db.notification.create({
    data: {
      userId: user.id,
      message: "Notificación de prueba jijo",
      orderId: order1.id,
    },
  });

  console.log("Seed ejecutada correctamente");
}


main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());