import type { AccessLevel, DashboardRole, PlatformModule } from "@/types/rbac";

export const PERMISSIONS_MATRIX: Record<
  DashboardRole,
  Record<PlatformModule, AccessLevel>
> = {
  owner: {
    globalAnalytics: "full",
    products: "full",
    users: "full",
    finance: "full",
    projects: "full",
    hr: "full",
    api: "full",
    support: "full",
    security: "full",
  },
  company: {
    globalAnalytics: "limited",
    products: "view",
    users: "company",
    finance: "limited",
    projects: "company",
    hr: "limited",
    api: "none",
    support: "view",
    security: "limited",
  },
  "product-manager": {
    globalAnalytics: "assigned",
    products: "assigned",
    users: "team",
    finance: "none",
    projects: "assigned",
    hr: "none",
    api: "view",
    support: "view",
    security: "none",
  },
  developer: {
    globalAnalytics: "own",
    products: "assigned",
    users: "own",
    finance: "none",
    projects: "assigned",
    hr: "own",
    api: "assigned",
    support: "none",
    security: "technical",
  },
  finance: {
    globalAnalytics: "finance",
    products: "view",
    users: "none",
    finance: "full",
    projects: "none",
    hr: "none",
    api: "none",
    support: "none",
    security: "none",
  },
  hr: {
    globalAnalytics: "hr",
    products: "none",
    users: "hr",
    finance: "limited",
    projects: "none",
    hr: "full",
    api: "none",
    support: "none",
    security: "none",
  },
  customer: {
    globalAnalytics: "own",
    products: "purchased",
    users: "org",
    finance: "own",
    projects: "none",
    hr: "none",
    api: "own",
    support: "own",
    security: "own",
  },
  support: {
    globalAnalytics: "support",
    products: "limited",
    users: "limited",
    finance: "none",
    projects: "none",
    hr: "none",
    api: "none",
    support: "full",
    security: "limited",
  },
};

export function hasModuleAccess(
  role: DashboardRole,
  moduleName: PlatformModule
): boolean {
  return PERMISSIONS_MATRIX[role][moduleName] !== "none";
}
