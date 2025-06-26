"use client";

import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";

export default function HomePage() {
  return (
    <div className=" text-center bg-gradient-to-b from-gray-100/30 to-gray-200/30 dark:from-gray-800/30 dark:to-gray-900/30 min-h-screen">
      <div className="w-full  mx-auto w ">
        <Hero />
      </div>
    </div>
  );
}
