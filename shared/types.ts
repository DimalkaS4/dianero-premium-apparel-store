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
export interface Order {
  id: string;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
    selectedSize: string;
    images: string[];
  }[];
  total: number;
  status: 'pending' | 'paid';
  customer?: {
    name: string;
    email: string;
    address: string;
    city: string;
    state: string;
    zip: string;
    country: string;
  };
  timestamp?: string;
}