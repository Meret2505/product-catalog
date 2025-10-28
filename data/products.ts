import {Product} from "@/types";

export const products = [
  {
    id: 1,
    name: "Nike Air Zoom Pegasus 39",
    price: 129.99,
    description:
      "Легкие и удобные кроссовки для ежедневных тренировок и прогулок.",
    images: {
      Черный: "/nike-black.jpg",
      Белый: "/nike-white.jpg",
      Синий: "/nike-blue.jpeg",
    },
    colors: ["Черный", "Белый", "Синий"],
    sizes: ["40", "41", "42", "43", "44"],
  },
  {
    id: 2,
    name: "Adidas Ultraboost 22",
    price: 159.99,
    description:
      "Максимальный комфорт и амортизация для активных занятий спортом.",
    images: {
      Черный: "/adidas-black.webp",
      Белый: "/adidas-white.webp",
      Синий: "/adidas-blue.webp",
    },
    colors: ["Черный", "Белый", "Синий"],
    sizes: ["39", "40", "41", "42", "43"],
  },
  {
    id: 3,
    name: "Puma RS-X",
    price: 119.99,
    description: "Современный дизайн и отличная вентиляция стопы.",
    images: {
      Черный: "/puma-black.webp",
      Белый: "/puma-white.avif",
      Синий: "/puma-blue.jpeg",
    },
    colors: ["Черный", "Белый", "Синий"],
    sizes: ["38", "39", "40", "41", "42"],
  },
] satisfies Product[];
