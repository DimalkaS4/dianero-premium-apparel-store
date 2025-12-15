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
// Forward-declaration for an Order, to be used in checkout phase
// Note: CartItem is defined on the client in cart-store.ts
export interface Order {
  id: string;
  // items: CartItem[]; // This would cause a circular dependency if imported directly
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
  // Customer details would go here
}