import { IndexedEntity } from "./core-utils";
import type { Product } from "@shared/types";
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