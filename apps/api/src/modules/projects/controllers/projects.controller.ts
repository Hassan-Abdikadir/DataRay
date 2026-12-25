import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { AuthenticatedUser } from "../../../common/guards/jwt-auth.guard";
import { CreateProjectDto } from "../dto/create-project.dto";
import { ProjectsService } from "../services/projects.service";

@Controller("projects")
@Roles(
  RoleCode.OWNER,
  RoleCode.COMPANY_ADMIN,
  RoleCode.PRODUCT_MANAGER,
  RoleCode.DEVELOPER
)
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  @Get()
  findAll() {
    return this.projectsService.findAll();
  }

  @Post()
  @Roles(RoleCode.OWNER, RoleCode.COMPANY_ADMIN, RoleCode.PRODUCT_MANAGER)
  create(
    @Body() dto: CreateProjectDto,
    @Req() req: { user?: AuthenticatedUser }
  ) {
    return this.projectsService.create(dto, req.user?.sub);
  }
}
