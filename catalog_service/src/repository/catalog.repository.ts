import { PrismaClient } from "@prisma/client";
import type { ICatalogRepository } from "../interfaces/catalog.repository.iterface.js";
import type { Product } from "../models/product.model.js";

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
    return this._prisma.product.findUniqueOrThrow({
      where: { id: id },
    });
  }
}
