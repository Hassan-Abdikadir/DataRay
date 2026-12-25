import { Body, Controller, Get, Post, Req } from "@nestjs/common";
import { RoleCode } from "@prisma/client";
import { Roles } from "../../../common/decorators/roles.decorator";
import { AuthenticatedUser } from "../../../common/guards/jwt-auth.guard";
import { CreateExpenseDto, CreateInvoiceDto } from "../dto/finance.dto";
import { FinanceService } from "../services/finance.service";

@Controller("finance")
@Roles(RoleCode.OWNER, RoleCode.FINANCE_MANAGER)
export class FinanceController {
  constructor(private readonly financeService: FinanceService) {}

  @Get("invoices")
  listInvoices() {
    return this.financeService.listInvoices();
  }

  @Post("invoices")
  createInvoice(
    @Body() dto: CreateInvoiceDto,
    @Req() req: { user?: AuthenticatedUser }
  ) {
    return this.financeService.createInvoice(dto, req.user?.sub);
  }

  @Get("expenses")
  listExpenses() {
    return this.financeService.listExpenses();
  }

  @Post("expenses")
  createExpense(
    @Body() dto: CreateExpenseDto,
    @Req() req: { user?: AuthenticatedUser }
  ) {
    return this.financeService.createExpense(dto, req.user?.sub);
  }
}
