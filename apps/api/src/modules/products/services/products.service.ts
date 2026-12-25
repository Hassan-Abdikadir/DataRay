import { Injectable, NotFoundException } from "@nestjs/common";
import { ProductsRepository } from "../repositories/products.repository";
import { CreateProductDto } from "../dto/create-product.dto";
import { UpdateProductDto } from "../dto/update-product.dto";
import { ProductQueryDto } from "../dto/product-query.dto";

@Injectable()
export class ProductsService {
  constructor(private readonly repository: ProductsRepository) {}

  findAll(query: ProductQueryDto) {
    return this.repository.findAll(query);
  }

  async findOne(slug: string) {
    const product = await this.repository.findBySlug(slug);
    if (!product) {
      throw new NotFoundException(`Product '${slug}' not found`);
    }
    return product;
  }

  create(dto: CreateProductDto) {
    return this.repository.create(dto);
  }

  async update(slug: string, dto: UpdateProductDto) {
    await this.findOne(slug);
    return this.repository.update(slug, dto);
  }
}
