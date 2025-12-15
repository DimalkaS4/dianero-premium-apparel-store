import { IndexedEntity } from "./core-utils";
import type { Product, Order } from "@shared/types";
import { PRODUCTS } from "@shared/mock-data";
export class ProductEntity extends IndexedEntity<Product> {
  static readonly entityName = "product";
  static readonly indexName = "products";
  static readonly initialState: Product = {
    id: "",
    name: "",
    price: 0,
    category: "men",
    images: [],
    description: "",
    sizes: [],
  };
  static seedData = PRODUCTS;
}
export class OrderEntity extends IndexedEntity<Order> {
  static readonly entityName = "order";
  static readonly indexName = "orders";
  static readonly initialState: Order = {
    id: "",
    items: [],
    total: 0,
    status: "pending",
  };
  static seedData = []; // No seed data for orders
}