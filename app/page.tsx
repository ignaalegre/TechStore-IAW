"use client";

import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <div className="p-8 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-4">Bienvenido a TechStore</h1>
        <p className="text-gray-600 text-lg mb-8">
          Todo lo que necesitás para tu setup: periféricos, hardware y más.
        </p>

        <div className="relative w-full h-64 mb-8">
          <Image
            src="/banner.jpg"
            alt="Banner"
            layout="fill"
            objectFit="cover"
            className="rounded-lg shadow-lg"
          />
        </div>

        <Link
          href="/products"
          className="bg-black text-white px-6 py-3 rounded text-lg hover:bg-gray-800 transition"
        >
          Ver productos
        </Link>
      </div>
    </div>
  );
}
