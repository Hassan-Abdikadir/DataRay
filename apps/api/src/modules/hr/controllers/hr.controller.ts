import { Body, Controller, Get, Param, Patch, Post, Req } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { AuthenticatedUser } from "../../../common/guards/jwt-auth.guard";
import { CreateLeaveRequestDto } from "../dto/hr.dto";
import { HrService } from "../services/hr.service";

@Controller("hr")
@Roles(RoleCode.OWNER, RoleCode.COMPANY_ADMIN, RoleCode.HR_MANAGER)
export class HrController {
  constructor(private readonly hrService: HrService) {}

  @Get("leave-requests")
  listLeaveRequests() {
    return this.hrService.listLeaveRequests();
  }

  @Post("leave-requests")
  createLeaveRequest(@Body() dto: CreateLeaveRequestDto) {
    return this.hrService.createLeaveRequest(dto);
  }

  @Patch("leave-requests/:id/status")
  updateLeaveStatus(
    @Param("id") id: string,
    @Body("status") status: string,
    @Req() req: { user?: AuthenticatedUser }
  ) {
    return this.hrService.updateLeaveStatus(id, status, req.user?.sub);
  }
}
