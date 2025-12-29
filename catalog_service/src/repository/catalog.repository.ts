import { PrismaClient } from "@prisma/client";
import type { ICatalogRepository } from "../interfaces/catalog.repository.iterface";
import type { Product } from "../models/product.model";
import { NotFoundError } from "../utils/index";

export class CatalogRepository implements ICatalogRepository {
  private _prisma: PrismaClient;

  constructor() {
    this._prisma = new PrismaClient();
  }

  async create(data: Product): Promise<Product> {
    return this._prisma.product.create({ data: data });
  }
  async update(data: Product): Promise<Product> {
    return this._prisma.product.update({
      where: { id: data.id },
      data: data,
    });
  }
  async delete(id: any): Promise<Product> {
    return this._prisma.product.delete({
      where: { id: id },
    });
  }
  async find(limit: number = 10, offset: number = 0): Promise<Product[]> {
    return this._prisma.product.findMany({
      take: limit,
      skip: offset,
    });
  }
  async findOne(id: number): Promise<Product> {
    const product = await this._prisma.product.findUnique({
      where: { id: id },
    });
    if (!product){
      throw new NotFoundError("product not found")
    }
    return Promise.resolve(product);
  }

  findStock(ids: number[]): Promise<Product[]> {
    return this._prisma.product.findMany({
      where: {
        id: {
          in: ids,
        },
      },
    });
  }
}
