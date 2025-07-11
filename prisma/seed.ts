import { db } from "@/lib/db";

async function main() {
  // Limpio tablas relacionadas (orden importante por FK)
  await db.order.deleteMany();
  await db.product.deleteMany();
  await db.category.deleteMany();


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

  


  

  console.log("Seed ejecutada correctamente");
}


main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());