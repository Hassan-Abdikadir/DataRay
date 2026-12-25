import { Body, Controller, Get, Param, Patch, Post, Query } from "@nestjs/common";
import { RoleCode, TaskStatus } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { CreateTaskDto } from "../dto/create-task.dto";
import { TasksService } from "../services/tasks.service";

@Controller("tasks")
@Roles(
  RoleCode.OWNER,
  RoleCode.COMPANY_ADMIN,
  RoleCode.PRODUCT_MANAGER,
  RoleCode.DEVELOPER
)
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  @Get()
  findAll(@Query("projectId") projectId?: string) {
    return this.tasksService.findAll(projectId);
  }

  @Post()
  create(@Body() dto: CreateTaskDto) {
    return this.tasksService.create(dto);
  }

  @Patch(":id/status")
  updateStatus(
    @Param("id") id: string,
    @Body("status") status: TaskStatus
  ) {
    return this.tasksService.updateStatus(id, status);
  }
}
