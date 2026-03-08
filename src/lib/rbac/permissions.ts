import { Module, Role, type ModuleType, type RoleType } from "./roles";

/**
 * Maps URL route prefixes to their corresponding module.
 */
export const routeToModule: Record<string, ModuleType> = {
  "/national": Module.NATIONAL_DASHBOARD,
  "/district": Module.DISTRICT_DASHBOARD,
  "/beneficiaries": Module.BENEFICIARY_MANAGEMENT,
  "/payments": Module.PAYMENT_DISBURSEMENT,
  "/disbursements": Module.PAYMENT_DISBURSEMENT,
  "/fraud": Module.FRAUD_DETECTION,
  "/fraud-alerts": Module.FRAUD_DETECTION,
  "/tcb": Module.TCB_MANAGEMENT,
  "/field-officer": Module.FIELD_OPERATIONS,
  "/surveys": Module.SURVEYS,
  "/grievances": Module.GRIEVANCES,
  "/disaster": Module.DISASTER_MANAGEMENT,
  "/transparency": Module.TRANSPARENCY_PORTAL,
  "/admin/users": Module.USER_MANAGEMENT,
  "/admin/roles": Module.ROLE_MANAGEMENT,
  "/admin/audit": Module.AUDIT_LOG,
  "/admin/settings": Module.SYSTEM_SETTINGS,
  "/reports": Module.REPORTS,
  "/analytics": Module.ANALYTICS,
  "/beneficiary-portal": Module.BENEFICIARY_PORTAL,
  "/women-empowerment": Module.WOMEN_EMPOWERMENT,
  "/family-score": Module.FAMILY_SCORE,
};

/**
 * Default landing route for each role after login.
 */
export const roleDefaultRoute: Record<RoleType, string> = {
  [Role.SUPER_ADMIN]: "/national",
  [Role.SECRETARY]: "/national",
  [Role.DIRECTOR]: "/national",
  [Role.ANALYST]: "/national",
  [Role.DC]: "/district",
  [Role.UNO]: "/district",
  [Role.SSO]: "/district",
  [Role.TCB_MANAGER]: "/tcb",
  [Role.FIELD_OFFICER]: "/field-officer",
  [Role.BENEFICIARY]: "/beneficiary-portal",
};

/**
 * Resolve a pathname to its module. Matches the longest prefix.
 */
export function getModuleForRoute(pathname: string): ModuleType | null {
  // Sort routes by length descending so longer (more specific) paths match first
  const sortedRoutes = Object.keys(routeToModule).sort(
    (a, b) => b.length - a.length
  );

  for (const route of sortedRoutes) {
    if (pathname === route || pathname.startsWith(route + "/")) {
      return routeToModule[route];
    }
  }
  return null;
}

/**
 * Get the default route for a role.
 */
export function getDefaultRoute(role: RoleType): string {
  return roleDefaultRoute[role] ?? "/";
}

/**
 * Get all routes accessible by a role.
 */
export function getAccessibleRoutes(role: RoleType): string[] {
  const { getAccessibleModules } = require("./roles");
  const accessibleModules: ModuleType[] = getAccessibleModules(role);

  return Object.entries(routeToModule)
    .filter(([, module]) => accessibleModules.includes(module))
    .map(([route]) => route);
}
