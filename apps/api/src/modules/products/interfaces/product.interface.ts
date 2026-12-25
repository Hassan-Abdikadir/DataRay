import { ProductStatus } from "@prisma/client";

export interface ProductSummary {
  id: string;
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  version: string;
}
