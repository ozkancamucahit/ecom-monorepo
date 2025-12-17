import type { ICatalogRepository } from "../interfaces/catalog.repository.iterface.js";

export class CatalogService {
  private _repository: ICatalogRepository;
  constructor(repository: ICatalogRepository) {
    this._repository = repository;
  }

  createProduct(input: any) {}

  updateProduct(input: any) {}

  getProducts(limit: number, offset: number) {}
  getProduct(id: number) {}

  deleteProduct(id: number) {}
}
