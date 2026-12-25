import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../database/prisma.service";
import { AuditLogsService } from "../../audit-logs/services/audit-logs.service";
import { CreateDepartmentDto } from "../dto/create-department.dto";

@Injectable()
export class DepartmentsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService
  ) {}

  findAll() {
    return this.prisma.department.findMany({
      include: { _count: { select: { employees: true } } },
      orderBy: { name: "asc" },
    });
  }

  async create(dto: CreateDepartmentDto, actorId?: string) {
    const dept = await this.prisma.department.create({ data: dto });
    await this.auditLogs.record({
      actorId,
      action: "DEPARTMENT_CREATED",
      resource: `department:${dept.id}`,
      metadata: { name: dept.name },
    });
    return dept;
  }
}
