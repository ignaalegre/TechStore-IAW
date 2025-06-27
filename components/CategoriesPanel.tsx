import Image from "next/image";

const categories = [
  {
    id: "cpu",
    name: "Procesadores",
    image: "/HomePageImages/procesadores.avif",
    featured: true,
  },
  {
    id: "gpu",
    name: "Placas de Video",
    image: "/HomepageImages/placas-video.webp",
  },
  {
    id: "ram",
    name: "Memorias RAM",
    image: "/HomepageImages/memoria-ram.jpg",
  },
  {
    id: "motherboard",
    name: "Placas Madre",
    image: "/HomepageImages/mobo.jpg",
  },
  {
    id: "storage",
    name: "Almacenamiento",
    image: "/HomepageImages/almacenamiento.jpg",
  },
  {
    id: "monitors",
    name: "Monitores",
    image: "/HomepageImages/monitor.jpeg",
  },
  {
    id: "peripherals",
    name: "Periféricos",
    image: "/HomepageImages/perifericos.jpg",
  },
  {
    id: "cases",
    name: "Gabinetes",
    image: "/HomepageImages/gabinete.jpg",
  },
  {
    id: "psu",
    name: "Fuentes",
    image: "/HomepageImages/fuente.jpg",
  },
  {
    id: "refrigeration",
    name: "Refrigeración",
    image: "/HomepageImages/refrigeracion.avif",
  },
];

export default function CategoriesPanel() {
  const featured = categories.find((cat) => cat.featured);
  const others = categories.filter((cat) => !cat.featured);

  return (
    <div className="bg-gray-200 dark:bg-gray-950 flex flex-col md:flex-row gap-4 p-4 border rounded-lg ">
      {/* Categoría destacada */}
      {featured && (
        <div className=" w-full md:w-1/2 relative aspect-square rounded-3xl overflow-hidden hover:scale-102 transition-transform duration-300">
          <Image
            src={featured.image}
            alt={featured.name}
            fill
            className="object-cover items-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-black/60 hover:opacity-0 transition-opacity duration-300" />
          <div className="absolute bottom-0 bg-black/70 mb-6 w-full text-white text-center py-2 font-light font-mono text-xl z-10 ">
            {featured.name}
          </div>
        </div>
      )}

      {/* Otras categorías */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 flex-1 ">
        {others.map((cat, index) => (
          <div
            key={cat.id}
            className={`group relative aspect-square rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300
 ${index === others.length - 1 ? " hidden lg:block lg:col-span-1 " : " "}`}
          >
            <Image
              src={cat.image}
              alt={cat.name}
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-black/60 transition-opacity duration-300 group-hover:opacity-0" />
            <div className="absolute bottom-0 mb-6 bg-black/70  w-full text-white font-light font-mono text-md lg:text-xl text-center py-1  z-10">
              {cat.name}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
