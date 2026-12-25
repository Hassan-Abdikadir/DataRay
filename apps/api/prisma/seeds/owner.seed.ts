import { PrismaClient, RoleCode } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function run() {
  const email = process.env.OWNER_SEED_EMAIL || "owner@dataray.so";
  const password = process.env.OWNER_SEED_PASSWORD || "ChangeMe123!";
  const passwordHash = await bcrypt.hash(password, 12);

  const owner = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      email,
      fullName: "DataRay Founder",
      passwordHash,
    },
  });

  const ownerRole = await prisma.role.findUnique({
    where: { code: RoleCode.OWNER },
  });

  if (ownerRole) {
    const existing = await prisma.userRole.findFirst({
      where: { userId: owner.id, roleId: ownerRole.id, organizationId: null },
    });
    if (!existing) {
      await prisma.userRole.create({
        data: { userId: owner.id, roleId: ownerRole.id },
      });
    }
  }
}
