import { db } from "@/lib/db";

async function main() {
  const products = [
    {
      name: "Procesador AMD Ryzen 5 5600X",
      description: "6 núcleos, 12 hilos, hasta 4.6GHz. Ideal para gaming y productividad.",
      price: 154900,
      image: "https://example.com/images/ryzen5600x.jpg"
    },
    {
      name: "Placa de Video NVIDIA RTX 3060 Ti",
      description: "8GB GDDR6. Excelente rendimiento para gaming en 1080p y 1440p.",
      price: 459999,
      image: "https://example.com/images/rtx3060ti.jpg"
    },
    {
      name: "Memoria RAM Corsair Vengeance RGB Pro 16GB (2x8GB) 3200MHz",
      description: "DDR4, CL16, con iluminación RGB. Ideal para setups gamers.",
      price: 89900,
      image: "https://example.com/images/corsair_rgb_16gb.jpg"
    },
    {
      name: "Disco SSD Kingston NV2 1TB NVMe PCIe 4.0",
      description: "Almacenamiento rápido para sistema operativo y juegos.",
      price: 99999,
      image: "https://example.com/images/kingston_nv2_1tb.jpg"
    },
    {
      name: "Fuente EVGA 600W 80 Plus White",
      description: "Fuente de alimentación confiable con certificación 80 Plus.",
      price: 65900,
      image: "https://example.com/images/evga_600w.jpg"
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