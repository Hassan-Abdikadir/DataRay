import { ProductEntity } from "../entities/product.entity";
import { ProductSummary } from "../interfaces/product.interface";

export class ProductMapper {
  static toSummary(product: ProductEntity): ProductSummary {
    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      category: product.category,
      status: product.status,
      version: product.version,
    };
  }
}
