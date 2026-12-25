import { Body, Controller, Post, Req } from "@nestjs/common";
import { AuthenticatedUser } from "../../../common/guards/jwt-auth.guard";
import { AiPromptDto } from "../dto/ai.dto";
import { AiService } from "../services/ai.service";

@Controller("ai")
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post("query")
  query(
    @Body() dto: AiPromptDto,
    @Req() req: { user: AuthenticatedUser }
  ) {
    return this.aiService.query({
      actorId: req.user.sub,
      roles: req.user.roles,
      prompt: dto.prompt,
    });
  }
}
