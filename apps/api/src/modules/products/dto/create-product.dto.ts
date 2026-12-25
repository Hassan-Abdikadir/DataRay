import { IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { ProductStatus } from "@prisma/client";

export class CreateProductDto {
  @IsString()
  @MinLength(2)
  slug!: string;

  @IsString()
  @MinLength(2)
  name!: string;

  @IsString()
  category!: string;

  @IsString()
  description!: string;

  @IsOptional()
  @IsEnum(ProductStatus)
  status?: ProductStatus;

  @IsOptional()
  @IsString()
  version?: string;
}
