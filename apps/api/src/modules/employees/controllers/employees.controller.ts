import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { AuthenticatedUser } from "../../../common/guards/jwt-auth.guard";
import { CreateEmployeeDto } from "../dto/create-employee.dto";
import { EmployeesService } from "../services/employees.service";

@Controller("employees")
@Roles(RoleCode.OWNER, RoleCode.COMPANY_ADMIN, RoleCode.HR_MANAGER)
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  @Get()
  findAll() {
    return this.employeesService.findAll();
  }

  @Post()
  create(
    @Body() dto: CreateEmployeeDto,
    @Req() req: { user?: AuthenticatedUser }
  ) {
    return this.employeesService.create(dto, req.user?.sub);
  }
}
