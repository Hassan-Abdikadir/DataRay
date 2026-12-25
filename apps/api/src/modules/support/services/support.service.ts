import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../../../database/prisma.service";
import { CreateTicketDto } from "../dto/support.dto";

@Injectable()
export class SupportService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(organizationId?: string) {
    return this.prisma.ticket.findMany({
      where: organizationId ? { organizationId } : undefined,
      include: { organization: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });
  }

  create(dto: CreateTicketDto) {
    return this.prisma.ticket.create({ data: dto });
  }

  async updateStatus(id: string, status: string) {
    const existing = await this.prisma.ticket.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Ticket '${id}' not found`);
    }
    return this.prisma.ticket.update({
      where: { id },
      data: { status },
    });
  }
}
