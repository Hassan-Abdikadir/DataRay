import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { CreateTicketDto } from "../dto/support.dto";
import { SupportService } from "../services/support.service";

@Controller("support")
@Roles(RoleCode.OWNER, RoleCode.SUPPORT_AGENT, RoleCode.CUSTOMER)
export class SupportController {
  constructor(private readonly supportService: SupportService) {}

  @Get("tickets")
  findAll(@Query("organizationId") organizationId?: string) {
    return this.supportService.findAll(organizationId);
  }

  @Post("tickets")
  create(@Body() dto: CreateTicketDto) {
    return this.supportService.create(dto);
  }

  @Patch("tickets/:id/status")
  @Roles(RoleCode.OWNER, RoleCode.SUPPORT_AGENT)
  updateStatus(@Param("id") id: string, @Body("status") status: string) {
    return this.supportService.updateStatus(id, status);
  }
}
