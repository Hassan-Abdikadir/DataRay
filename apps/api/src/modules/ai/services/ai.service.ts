import { Injectable } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { AuditLogsService } from "../../audit-logs/services/audit-logs.service";

@Injectable()
export class AiService {
  constructor(private readonly auditLogs: AuditLogsService) {}

  async query(input: {
    actorId: string;
    roles: RoleCode[];
    prompt: string;
  }) {
    await this.auditLogs.record({
      actorId: input.actorId,
      action: "AI_QUERY_EXECUTED",
      resource: "dataray-ai",
      metadata: { roles: input.roles, promptLength: input.prompt.length },
    });

    const providerConfigured = Boolean(process.env.DATARAY_AI_PROVIDER_KEY);
    return {
      configured: providerConfigured,
      status: providerConfigured ? "connected" : "provider_not_configured",
      allowedScopes: input.roles,
      message: providerConfigured
        ? "Authorized DataRay AI provider ready."
        : "DataRay AI provider credentials are not configured. Configure DATARAY_AI_PROVIDER_KEY to enable live AI completions.",
    };
  }
}
