export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  images: Record<string, string>;
  colors: string[];
  sizes: string[];
}
