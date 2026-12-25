import { IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { TaskStatus } from "@prisma/client";

export class CreateTaskDto {
  @IsString()
  projectId!: string;

  @IsString()
  @MinLength(2)
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsEnum(TaskStatus)
  status?: TaskStatus;

  @IsOptional()
  @IsString()
  priority?: string;
}
