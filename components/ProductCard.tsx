"use client";

import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types";

export default function ProductCard({ product }: { product: Product }) {
  const firstImage = Object.values(product.images)[0];

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-300 transform hover:-translate-y-1">
      <div className="relative w-full h-72 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
        <Image
          src={firstImage}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
          {product.price} TMT
        </div>
      </div>

      <div className="p-5 flex flex-col gap-3">
        <h2 className="font-bold text-lg text-gray-800 line-clamp-2 min-h-[3.5rem]">
          {product.name}
        </h2>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span className="bg-gray-100 px-2 py-1 rounded">
            {product.colors.length} цветов
          </span>
          <span className="bg-gray-100 px-2 py-1 rounded">
            {product.sizes.length} размеров
          </span>
        </div>

        <Link
          href={`/product/${product.id}`}
          className="text-center bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-2.5 rounded-lg mt-2 font-semibold transition-all duration-300 transform hover:scale-105"
        >
          Подробнее
        </Link>
      </div>
    </div>
  );
}
