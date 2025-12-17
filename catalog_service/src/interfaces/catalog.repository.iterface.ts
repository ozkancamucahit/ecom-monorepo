import type { Product } from "../models/product.model.js";

export interface ICatalogRepository {
  create(data: Product): Promise<Product>;
  update(data: Product): Promise<Product>;
  delete(data: any): Promise<Product>;
  find(): Promise<Product[]>;
  findOne(id: number): Promise<Product>;
}
