import { Injectable, NotFoundException } from "@nestjs/common";
import { OrganizationStatus } from "@prisma/client";
import { PrismaService } from "../../../database/prisma.service";
import { AuditLogsService } from "../../audit-logs/services/audit-logs.service";
import { CreateOrganizationDto } from "../dto/create-organization.dto";

@Injectable()
export class OrganizationsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService
  ) {}

  findAll(status?: OrganizationStatus) {
    return this.prisma.organization.findMany({
      where: status ? { status } : undefined,
      include: { _count: { select: { members: true, subscriptions: true } } },
      orderBy: { createdAt: "desc" },
    });
  }

  async create(dto: CreateOrganizationDto, actorId?: string) {
    const org = await this.prisma.organization.create({ data: dto });
    await this.auditLogs.record({
      actorId,
      action: "ORGANIZATION_CREATED",
      resource: `organization:${org.id}`,
      metadata: { name: org.name, slug: org.slug },
    });
    return org;
  }

  async updateStatus(id: string, status: OrganizationStatus, actorId?: string) {
    const existing = await this.prisma.organization.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Organization '${id}' not found`);
    }
    const updated = await this.prisma.organization.update({
      where: { id },
      data: { status },
    });
    await this.auditLogs.record({
      actorId,
      action: "ORGANIZATION_STATUS_UPDATED",
      resource: `organization:${id}`,
      metadata: { previousStatus: existing.status, nextStatus: status },
    });
    return updated;
  }
}
