import { RoleCode } from "@prisma/client";

export class ProductPolicy {
  static canMutate(roles: RoleCode[]): boolean {
    return (
      roles.includes(RoleCode.OWNER) ||
      roles.includes(RoleCode.PRODUCT_MANAGER)
    );
  }
}
