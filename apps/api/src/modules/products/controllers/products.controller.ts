import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { ProductsService } from "../services/products.service";
import { CreateProductDto } from "../dto/create-product.dto";
import { UpdateProductDto } from "../dto/update-product.dto";
import { ProductQueryDto } from "../dto/product-query.dto";

@Controller("products")
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  findAll(@Query() query: ProductQueryDto) {
    return this.productsService.findAll(query);
  }

  @Get(":slug")
  findOne(@Param("slug") slug: string) {
    return this.productsService.findOne(slug);
  }

  @Post()
  @Roles(RoleCode.OWNER, RoleCode.PRODUCT_MANAGER)
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  @Patch(":slug")
  @Roles(RoleCode.OWNER, RoleCode.PRODUCT_MANAGER)
  update(@Param("slug") slug: string, @Body() dto: UpdateProductDto) {
    return this.productsService.update(slug, dto);
  }
}
