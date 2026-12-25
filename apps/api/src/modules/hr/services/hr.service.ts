import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../../database/prisma.service";
import { AuditLogsService } from "../../audit-logs/services/audit-logs.service";
import { CreateLeaveRequestDto } from "../dto/hr.dto";

@Injectable()
export class HrService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService
  ) {}

  listLeaveRequests() {
    return this.prisma.leaveRequest.findMany({
      include: {
        employee: {
          include: {
            user: { select: { id: true, fullName: true, email: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  createLeaveRequest(dto: CreateLeaveRequestDto) {
    return this.prisma.leaveRequest.create({
      data: {
        employeeId: dto.employeeId,
        type: dto.type,
        startsAt: new Date(dto.startsAt),
        endsAt: new Date(dto.endsAt),
      },
    });
  }

  async updateLeaveStatus(id: string, status: string, actorId?: string) {
    const existing = await this.prisma.leaveRequest.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Leave request '${id}' not found`);
    }
    const updated = await this.prisma.leaveRequest.update({
      where: { id },
      data: { status },
    });
    await this.auditLogs.record({
      actorId,
      action: "LEAVE_REQUEST_UPDATED",
      resource: `leave_request:${id}`,
      metadata: { status },
    });
    return updated;
  }
}
