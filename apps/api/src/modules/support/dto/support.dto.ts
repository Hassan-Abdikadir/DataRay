import { IsOptional, IsString, MinLength } from "class-validator";

export class CreateTicketDto {
  @IsString()
  organizationId!: string;

  @IsString()
  @MinLength(3)
  subject!: string;

  @IsOptional()
  @IsString()
  priority?: string;
}
