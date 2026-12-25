import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { AuthenticatedUser } from "../../../common/guards/jwt-auth.guard";
import { CreateDepartmentDto } from "../dto/create-department.dto";
import { DepartmentsService } from "../services/departments.service";

@Controller("departments")
@Roles(RoleCode.OWNER, RoleCode.COMPANY_ADMIN, RoleCode.HR_MANAGER)
export class DepartmentsController {
  constructor(private readonly departmentsService: DepartmentsService) {}

  @Get()
  findAll() {
    return this.departmentsService.findAll();
  }

  @Post()
  create(
    @Body() dto: CreateDepartmentDto,
    @Req() req: { user?: AuthenticatedUser }
  ) {
    return this.departmentsService.create(dto, req.user?.sub);
  }
}
