export type DashboardRole =
  | "owner"
  | "company"
  | "product-manager"
  | "developer"
  | "finance"
  | "hr"
  | "customer"
  | "support";

export type AccessLevel =
  | "full"
  | "limited"
  | "assigned"
  | "own"
  | "view"
  | "company"
  | "team"
  | "org"
  | "hr"
  | "finance"
  | "support"
  | "purchased"
  | "technical"
  | "none";

export type PlatformModule =
  | "globalAnalytics"
  | "products"
  | "users"
  | "finance"
  | "projects"
  | "hr"
  | "api"
  | "support"
  | "security";

export interface RoleDefinition {
  id: DashboardRole;
  code: string;
  label: string;
  labelSo: string;
  description: string;
  basePath: `/${DashboardRole}`;
  badgeColor: string;
}

export interface NavSubItem {
  label: string;
  href: string;
}

export interface NavGroup {
  id: string;
  label: string;
  icon: string;
  href: string;
  items?: NavSubItem[];
}
