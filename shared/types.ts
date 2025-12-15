export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}
export type ProductCategory = 'men' | 'women';
export interface Product {
  id: string;
  name: string;
  price: number;
  category: ProductCategory;
  images: string[]; // [0] is primary, [1] is hover
  description: string;
  sizes: string[];
}