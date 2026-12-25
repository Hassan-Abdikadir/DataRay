import { IsEnum, IsOptional, IsString } from "class-validator";
import { ProductStatus } from "@prisma/client";

export class ProductQueryDto {
  @IsOptional()
  @IsEnum(ProductStatus)
  status?: ProductStatus;

  @IsOptional()
  @IsString()
  search?: string;
}
