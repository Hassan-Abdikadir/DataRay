import { IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { OrganizationStatus } from "@prisma/client";

export class CreateOrganizationDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsString()
  @MinLength(2)
  slug!: string;

  @IsOptional()
  @IsEnum(OrganizationStatus)
  status?: OrganizationStatus;
}
