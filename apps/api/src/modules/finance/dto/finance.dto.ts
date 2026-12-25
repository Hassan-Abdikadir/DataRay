import { IsDateString, IsInt, IsOptional, IsString, Min } from "class-validator";

export class CreateInvoiceDto {
  @IsString()
  organizationId!: string;

  @IsString()
  invoiceNumber!: string;

  @IsInt()
  @Min(1)
  amountCents!: number;

  @IsOptional()
  @IsString()
  currency?: string;

  @IsDateString()
  dueDate!: string;
}

export class CreateExpenseDto {
  @IsString()
  title!: string;

  @IsString()
  category!: string;

  @IsInt()
  @Min(1)
  amountCents!: number;
}
