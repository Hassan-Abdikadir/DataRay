import { Controller, Get, Req } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { AuthenticatedUser } from "../../../common/guards/jwt-auth.guard";
import { UsersService } from "../services/users.service";

@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get("me")
  getProfile(@Req() req: { user: AuthenticatedUser }) {
    return this.usersService.findById(req.user.sub);
  }

  @Get()
  @Roles(RoleCode.OWNER, RoleCode.COMPANY_ADMIN)
  findAll() {
    return this.usersService.findAll();
  }
}
