import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from './api-client';
import type { Product, Order, ProductCategory } from '@shared/types';
//== QUERIES ==//
// Fetch a paginated list of products, optionally filtered by category
export const useProducts = (filters: { category?: ProductCategory } = {}) => {
  return useQuery<{ items: Product[]; next: string | null }, Error>({
    queryKey: ['products', filters.category],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (filters.category) {
        params.append('category', filters.category);
      }
      return api<{ items: Product[]; next: string | null }>(`/api/products?${params.toString()}`);
    },
  });
};
// Fetch a single product by its ID
export const useProduct = (id: string | undefined) => {
  return useQuery<Product, Error>({
    queryKey: ['product', id],
    queryFn: () => api<Product>(`/api/products/${id}`),
    enabled: !!id, // Only run the query if the id is not undefined
  });
};
//== MUTATIONS ==//
// Create a new order
export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  return useMutation<Order, Error, Omit<Order, 'id' | 'status' | 'timestamp'>>({
    mutationFn: (newOrder) => api<Order>('/api/orders', {
      method: 'POST',
      body: JSON.stringify(newOrder),
    }),
    onSuccess: () => {
      // Invalidate and refetch any queries that might be affected by a new order
      // For example, if there was an order history page:
      // queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
};