import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function run() {
  const departments = [
    "Software Engineering",
    "AI & Data Science",
    "Cybersecurity",
    "Product Development",
    "Finance & Accounting",
    "Human Resources",
    "Marketing & Sales",
    "Customer Support",
  ];

  for (const name of departments) {
    await prisma.department.upsert({
      where: { name },
      update: {},
      create: { name },
    });
  }
}
