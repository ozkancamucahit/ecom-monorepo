import type { ICatalogRepository } from "../interfaces/catalog.repository.iterface.js";
import type { Product } from "../models/product.model.js";

export class MockCatalogRepository implements ICatalogRepository {
  constructor() {}
  create(data: Product): Promise<Product> {
    throw new Error("Method not implemented.");
  }
  update(data: Product): Promise<Product> {
    throw new Error("Method not implemented.");
  }
  delete(data: any): Promise<Product> {
    throw new Error("Method not implemented.");
  }
  find(): Promise<Product[]> {
    throw new Error("Method not implemented.");
  }
  findOne(id: number): Promise<Product> {
    throw new Error("Method not implemented.");
  }
}
