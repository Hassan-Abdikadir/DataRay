import type { DashboardRole, NavGroup } from "@/types/rbac";
import { ownerNavigation } from "./owner";
import { companyNavigation } from "./company";
import { productManagerNavigation } from "./product-manager";
import { developerNavigation } from "./developer";
import { financeNavigation } from "./finance";
import { hrNavigation } from "./hr";
import { customerNavigation } from "./customer";
import { supportNavigation } from "./support";

export const ROLE_NAVIGATION: Record<DashboardRole, NavGroup[]> = {
  owner: ownerNavigation,
  company: companyNavigation,
  "product-manager": productManagerNavigation,
  developer: developerNavigation,
  finance: financeNavigation,
  hr: hrNavigation,
  customer: customerNavigation,
  support: supportNavigation,
};
