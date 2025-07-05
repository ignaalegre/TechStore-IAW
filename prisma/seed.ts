import { db } from "@/lib/db";

async function main() {
  // Crear categorías
  const categories = [
    {
      id: 1,
      name: "Procesadores",
      slug: "procesadores",
      image: "/HomePageImages/procesadores.avif",
      featured: true
    },
    {
      id: 2,
      name: "Placas de Video",
      slug: "placas-de-video",
      image: "/HomepageImages/placas-video.webp",
    },
    {
      id: 3,
      name: "Memorias RAM",
      slug: "memorias-ram",
      image: "/HomepageImages/memoria-ram.jpg",
    },
    {
      id: 4,
      name: "Almacenamiento",
      slug: "almacenamiento",
      image: "/HomepageImages/almacenamiento.jpg",
    },
    {
      id: 5,
      name: "Fuentes de alimentación",
      slug: "fuentes-de-alimentacion",
      image: "/HomepageImages/fuente.jpg",
    },
  ];

  const createdCategories = await Promise.all(
    categories.map(category => db.category.create({ data: category }))
  );

  const products = [
    {
      name: "Procesador AMD Ryzen 5 5600X",
      manufacturer: "AMD",
      model: "Ryzen 5 5600X",
      description: "6 núcleos, 12 hilos, hasta 4.6GHz. Ideal para gaming y productividad.",
      price: 154900,
      image: "https://cdn.pixabay.com/photo/2024/10/23/18/54/squirrel-monkeys-9143848_960_720.jpg",
      categoryId: 1, // Cambiá este valor según tu tabla Category
    },
    {
      name: "Placa de Video NVIDIA RTX 3060 Ti",
      manufacturer: "NVIDIA",
      model: "RTX 3060 Ti",
      description: "8GB GDDR6. Excelente rendimiento para gaming en 1080p y 1440p.",
      price: 459999,
      image: "https://cdn.pixabay.com/photo/2024/10/23/18/54/squirrel-monkeys-9143848_960_720.jpg",
      categoryId: 2,
    },
    {
      name: "Memoria RAM Corsair Vengeance RGB Pro 16GB (2x8GB) 3200MHz",
      manufacturer: "Corsair",
      model: "Vengeance RGB Pro 16GB 3200MHz",
      description: "DDR4, CL16, con iluminación RGB. Ideal para setups gamers.",
      price: 89900,
      image: "https://cdn.pixabay.com/photo/2024/10/23/18/54/squirrel-monkeys-9143848_960_720.jpg",
      categoryId: 3,
    },
    {
      name: "Disco SSD Kingston NV2 1TB NVMe PCIe 4.0",
      manufacturer: "Kingston",
      model: "NV2 1TB PCIe 4.0",
      description: "Almacenamiento rápido para sistema operativo y juegos.",
      price: 99999,
      image: "https://cdn.pixabay.com/photo/2024/10/23/18/54/squirrel-monkeys-9143848_960_720.jpg",
      categoryId: 4,
    },
    {
      name: "Fuente EVGA 600W 80 Plus White",
      manufacturer: "EVGA",
      model: "600W 80 Plus White",
      description: "Fuente de alimentación confiable con certificación 80 Plus.",
      price: 65900,
      image: "https://cdn.pixabay.com/photo/2024/10/23/18/54/squirrel-monkeys-9143848_960_720.jpg",
      categoryId: 5,
    }
  ];

  for (const product of products) {
    await db.product.create({ data: product });
  }

  console.log("Productos agregados exitosamente.");
}

main()
  .catch(e => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());