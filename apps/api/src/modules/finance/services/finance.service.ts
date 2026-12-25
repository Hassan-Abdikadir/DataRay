import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../database/prisma.service";
import { AuditLogsService } from "../../audit-logs/services/audit-logs.service";
import { CreateExpenseDto, CreateInvoiceDto } from "../dto/finance.dto";

@Injectable()
export class FinanceService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly auditLogs: AuditLogsService
  ) {}

  listInvoices() {
    return this.prisma.invoice.findMany({
      include: { organization: { select: { id: true, name: true } } },
      orderBy: { createdAt: "desc" },
    });
  }

  async createInvoice(dto: CreateInvoiceDto, actorId?: string) {
    const invoice = await this.prisma.invoice.create({
      data: {
        organizationId: dto.organizationId,
        invoiceNumber: dto.invoiceNumber,
        amountCents: dto.amountCents,
        currency: dto.currency ?? "USD",
        dueDate: new Date(dto.dueDate),
      },
    });
    await this.auditLogs.record({
      actorId,
      action: "INVOICE_CREATED",
      resource: `invoice:${invoice.id}`,
      metadata: { invoiceNumber: invoice.invoiceNumber, amountCents: invoice.amountCents },
    });
    return invoice;
  }

  listExpenses() {
    return this.prisma.expense.findMany({ orderBy: { incurredAt: "desc" } });
  }

  async createExpense(dto: CreateExpenseDto, actorId?: string) {
    const expense = await this.prisma.expense.create({ data: dto });
    await this.auditLogs.record({
      actorId,
      action: "EXPENSE_RECORDED",
      resource: `expense:${expense.id}`,
      metadata: { title: expense.title, amountCents: expense.amountCents },
    });
    return expense;
  }
}
