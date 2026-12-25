import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../database/prisma.service";
import { AuditLogsService } from "../../audit-logs/services/audit-logs.service";
import { CreateEmployeeDto } from "../dto/create-employee.dto";

@Injectable()
export class EmployeesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService
  ) {}

  findAll() {
    return this.prisma.employee.findMany({
      include: {
        user: { select: { id: true, email: true, fullName: true, status: true } },
        department: { select: { id: true, name: true } },
      },
      orderBy: { hiredAt: "desc" },
    });
  }

  async create(dto: CreateEmployeeDto, actorId?: string) {
    const employee = await this.prisma.employee.create({ data: dto });
    await this.auditLogs.record({
      actorId,
      action: "EMPLOYEE_CREATED",
      resource: `employee:${employee.id}`,
      metadata: { userId: dto.userId, position: dto.position },
    });
    return employee;
  }
}
