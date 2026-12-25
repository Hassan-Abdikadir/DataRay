import { ProductStatus } from "@prisma/client";

export interface ProductEntity {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  status: ProductStatus;
  version: string;
  createdAt: Date;
  updatedAt: Date;
}
