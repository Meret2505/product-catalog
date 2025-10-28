"use client";

import Image from "next/image";
import { useState } from "react";
import { useCartStore } from "@/store/cartStore";
import { Product } from "@/types";
import { ShoppingCart, CheckCircle } from "lucide-react";

export default function ProductDetails({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addToCart = useCartStore((s) => s.addToCart);

  const image = product.images[color] || Object.values(product.images)[0];

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Section */}
        <div className="relative w-full h-[500px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl overflow-hidden">
          <Image
            src={image}
            alt={product.name}
            fill
            className="object-contain p-8 transition-all duration-300"
          />
        </div>

        {/* Details Section */}
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
            <p className="text-3xl font-bold text-blue-600 mt-3">{product.price} TMT</p>
          </div>

          <p className="text-gray-600 leading-relaxed">{product.description}</p>

          <div className="flex flex-col gap-5 bg-gray-50 p-6 rounded-xl">
            {/* Color Selection */}
            <div>
              <label className="font-semibold text-gray-700 block mb-2">Цвет:</label>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full border-2 border-gray-300 focus:border-blue-500 rounded-lg p-3 outline-none transition-colors"
              >
                {product.colors.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Size Selection */}
            <div>
              <label className="font-semibold text-gray-700 block mb-2">Размер:</label>
              <select
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className="w-full border-2 border-gray-300 focus:border-blue-500 rounded-lg p-3 outline-none transition-colors"
              >
                {product.sizes.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Quantity Selection */}
            <div>
              <label className="font-semibold text-gray-700 block mb-2">Количество:</label>
              <input
                type="number"
                min={1}
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="w-full border-2 border-gray-300 focus:border-blue-500 rounded-lg p-3 outline-none transition-colors"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <button className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg">
              Купить сейчас
            </button>
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
            >
              {added ? (
                <>
                  <CheckCircle className="w-5 h-5" />
                  Добавлено!
                </>
              ) : (
                <>
                  <ShoppingCart className="w-5 h-5" />
                  Добавить в корзину
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
