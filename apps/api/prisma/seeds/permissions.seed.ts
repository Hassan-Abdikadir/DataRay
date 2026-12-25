import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function run() {
  const permissions = [
    { key: "products.read", module: "products", description: "View products" },
    { key: "products.write", module: "products", description: "Create or update products" },
    { key: "organizations.manage", module: "organizations", description: "Manage organizations" },
    { key: "finance.manage", module: "finance", description: "Manage accounting & invoices" },
    { key: "hr.manage", module: "hr", description: "Manage employees & leave" },
    { key: "support.manage", module: "support", description: "Manage support tickets" },
    { key: "security.audit", module: "security", description: "View audit logs" },
  ];

  for (const p of permissions) {
    await prisma.permission.upsert({
      where: { key: p.key },
      update: { module: p.module, description: p.description },
      create: p,
    });
  }
}
