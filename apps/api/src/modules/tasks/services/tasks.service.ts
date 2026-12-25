import { Injectable, NotFoundException } from "@nestjs/common";
import { TaskStatus } from "@prisma/client";
import { PrismaService } from "../../../database/prisma.service";
import { CreateTaskDto } from "../dto/create-task.dto";

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(projectId?: string) {
    return this.prisma.task.findMany({
      where: projectId ? { projectId } : undefined,
      include: { project: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });
  }

  create(dto: CreateTaskDto) {
    return this.prisma.task.create({ data: dto });
  }

  async updateStatus(id: string, status: TaskStatus) {
    const existing = await this.prisma.task.findUnique({ where: { id } });
    if (!existing) {
      throw new NotFoundException(`Task '${id}' not found`);
    }
    return this.prisma.task.update({
      where: { id },
      data: { status },
    });
  }
}
