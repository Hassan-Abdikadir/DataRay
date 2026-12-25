import { Controller, Get, Query } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { AuditLogsService } from "../services/audit-logs.service";

@Controller("audit-logs")
@Roles(RoleCode.OWNER)
export class AuditLogsController {
  constructor(private readonly auditLogsService: AuditLogsService) {}

  @Get()
  findRecent(@Query("limit") limit?: string) {
    const parsed = limit ? Math.min(Number(limit) || 50, 200) : 50;
    return this.auditLogsService.findRecent(parsed);
  }
}
