import { PrismaClient, RoleCode } from "@prisma/client";

const prisma = new PrismaClient();

export async function run() {
  const roles: { code: RoleCode; name: string; description: string }[] = [
    { code: RoleCode.OWNER, name: "Owner / Super Admin", description: "Full platform control" },
    { code: RoleCode.COMPANY_ADMIN, name: "Company Admin", description: "Company operations" },
    { code: RoleCode.PRODUCT_MANAGER, name: "Product Manager", description: "Product lifecycle" },
    { code: RoleCode.DEVELOPER, name: "Developer", description: "Engineering workspace" },
    { code: RoleCode.FINANCE_MANAGER, name: "Finance Manager", description: "Financial operations" },
    { code: RoleCode.HR_MANAGER, name: "HR Manager", description: "People operations" },
    { code: RoleCode.CUSTOMER, name: "Customer", description: "Organization portal" },
    { code: RoleCode.SUPPORT_AGENT, name: "Support Agent", description: "Customer support" },
  ];

  for (const r of roles) {
    await prisma.role.upsert({
      where: { code: r.code },
      update: { name: r.name, description: r.description },
      create: r,
    });
  }
}
