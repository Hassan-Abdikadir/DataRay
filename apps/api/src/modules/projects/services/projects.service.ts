import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../database/prisma.service";
import { AuditLogsService } from "../../audit-logs/services/audit-logs.service";
import { CreateProjectDto } from "../dto/create-project.dto";

@Injectable()
export class ProjectsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService
  ) {}

  findAll() {
    return this.prisma.project.findMany({
      include: {
        product: { select: { id: true, name: true, slug: true } },
        _count: { select: { tasks: true, sprints: true } },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  async create(dto: CreateProjectDto, actorId?: string) {
    const project = await this.prisma.project.create({ data: dto });
    await this.auditLogs.record({
      actorId,
      action: "PROJECT_CREATED",
      resource: `project:${project.id}`,
      metadata: { name: project.name },
    });
    return project;
  }
}
