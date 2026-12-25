import { Body, Controller, Get, Param, Patch, Post, Query, Req } from "@nestjs/common";
import { OrganizationStatus, RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { AuthenticatedUser } from "../../../common/guards/jwt-auth.guard";
import { CreateOrganizationDto } from "../dto/create-organization.dto";
import { OrganizationsService } from "../services/organizations.service";

@Controller("organizations")
@Roles(RoleCode.OWNER)
export class OrganizationsController {
  constructor(private readonly organizationsService: OrganizationsService) {}

  @Get()
  findAll(@Query("status") status?: OrganizationStatus) {
    return this.organizationsService.findAll(status);
  }

  @Post()
  create(
    @Body() dto: CreateOrganizationDto,
    @Req() req: { user?: AuthenticatedUser }
  ) {
    return this.organizationsService.create(dto, req.user?.sub);
  }

  @Patch(":id/status")
  updateStatus(
    @Param("id") id: string,
    @Body("status") status: OrganizationStatus,
    @Req() req: { user?: AuthenticatedUser }
  ) {
    return this.organizationsService.updateStatus(id, status, req.user?.sub);
  }
}
