import type { Locale } from "@/lib/i18n";

/** All system roles */
export const Role = {
  SUPER_ADMIN: "super_admin",
  SECRETARY: "secretary",
  DIRECTOR: "director",
  DC: "dc",
  UNO: "uno",
  SSO: "sso",
  TCB_MANAGER: "tcb_manager",
  FIELD_OFFICER: "field_officer",
  ANALYST: "analyst",
  BENEFICIARY: "beneficiary",
} as const;

export type RoleType = (typeof Role)[keyof typeof Role];

export const ALL_ROLES: RoleType[] = Object.values(Role);

/** Module identifiers for permission checks */
export const Module = {
  NATIONAL_DASHBOARD: "national_dashboard",
  DISTRICT_DASHBOARD: "district_dashboard",
  BENEFICIARY_MANAGEMENT: "beneficiary_management",
  PAYMENT_DISBURSEMENT: "payment_disbursement",
  FRAUD_DETECTION: "fraud_detection",
  TCB_MANAGEMENT: "tcb_management",
  FIELD_OPERATIONS: "field_operations",
  SURVEYS: "surveys",
  GRIEVANCES: "grievances",
  DISASTER_MANAGEMENT: "disaster_management",
  TRANSPARENCY_PORTAL: "transparency_portal",
  USER_MANAGEMENT: "user_management",
  ROLE_MANAGEMENT: "role_management",
  AUDIT_LOG: "audit_log",
  SYSTEM_SETTINGS: "system_settings",
  REPORTS: "reports",
  ANALYTICS: "analytics",
  BENEFICIARY_PORTAL: "beneficiary_portal",
  WOMEN_EMPOWERMENT: "women_empowerment",
  FAMILY_SCORE: "family_score",
} as const;

export type ModuleType = (typeof Module)[keyof typeof Module];

/** Permission levels */
export type PermissionLevel = "full" | "read" | "write" | "none";

/**
 * Permission matrix: maps each role to their access level for each module.
 * 'full' = read + write + delete
 * 'read' = read only
 * 'write' = read + write
 * 'none' = no access
 */
const permissionMatrix: Record<RoleType, Record<ModuleType, PermissionLevel>> =
  {
    [Role.SUPER_ADMIN]: {
      [Module.NATIONAL_DASHBOARD]: "full",
      [Module.DISTRICT_DASHBOARD]: "full",
      [Module.BENEFICIARY_MANAGEMENT]: "full",
      [Module.PAYMENT_DISBURSEMENT]: "full",
      [Module.FRAUD_DETECTION]: "full",
      [Module.TCB_MANAGEMENT]: "full",
      [Module.FIELD_OPERATIONS]: "full",
      [Module.SURVEYS]: "full",
      [Module.GRIEVANCES]: "full",
      [Module.DISASTER_MANAGEMENT]: "full",
      [Module.TRANSPARENCY_PORTAL]: "full",
      [Module.USER_MANAGEMENT]: "full",
      [Module.ROLE_MANAGEMENT]: "full",
      [Module.AUDIT_LOG]: "full",
      [Module.SYSTEM_SETTINGS]: "full",
      [Module.REPORTS]: "full",
      [Module.ANALYTICS]: "full",
      [Module.BENEFICIARY_PORTAL]: "full",
      [Module.WOMEN_EMPOWERMENT]: "full",
      [Module.FAMILY_SCORE]: "full",
    },
    [Role.SECRETARY]: {
      [Module.NATIONAL_DASHBOARD]: "read",
      [Module.DISTRICT_DASHBOARD]: "read",
      [Module.BENEFICIARY_MANAGEMENT]: "read",
      [Module.PAYMENT_DISBURSEMENT]: "read",
      [Module.FRAUD_DETECTION]: "read",
      [Module.TCB_MANAGEMENT]: "read",
      [Module.FIELD_OPERATIONS]: "read",
      [Module.SURVEYS]: "read",
      [Module.GRIEVANCES]: "read",
      [Module.DISASTER_MANAGEMENT]: "read",
      [Module.TRANSPARENCY_PORTAL]: "read",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "read",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "full",
      [Module.ANALYTICS]: "full",
      [Module.BENEFICIARY_PORTAL]: "none",
      [Module.WOMEN_EMPOWERMENT]: "read",
      [Module.FAMILY_SCORE]: "read",
    },
    [Role.DIRECTOR]: {
      [Module.NATIONAL_DASHBOARD]: "read",
      [Module.DISTRICT_DASHBOARD]: "read",
      [Module.BENEFICIARY_MANAGEMENT]: "write",
      [Module.PAYMENT_DISBURSEMENT]: "write",
      [Module.FRAUD_DETECTION]: "read",
      [Module.TCB_MANAGEMENT]: "read",
      [Module.FIELD_OPERATIONS]: "read",
      [Module.SURVEYS]: "write",
      [Module.GRIEVANCES]: "write",
      [Module.DISASTER_MANAGEMENT]: "read",
      [Module.TRANSPARENCY_PORTAL]: "read",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "read",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "full",
      [Module.ANALYTICS]: "read",
      [Module.BENEFICIARY_PORTAL]: "none",
      [Module.WOMEN_EMPOWERMENT]: "write",
      [Module.FAMILY_SCORE]: "read",
    },
    [Role.DC]: {
      [Module.NATIONAL_DASHBOARD]: "none",
      [Module.DISTRICT_DASHBOARD]: "full",
      [Module.BENEFICIARY_MANAGEMENT]: "write",
      [Module.PAYMENT_DISBURSEMENT]: "write",
      [Module.FRAUD_DETECTION]: "read",
      [Module.TCB_MANAGEMENT]: "read",
      [Module.FIELD_OPERATIONS]: "write",
      [Module.SURVEYS]: "write",
      [Module.GRIEVANCES]: "write",
      [Module.DISASTER_MANAGEMENT]: "write",
      [Module.TRANSPARENCY_PORTAL]: "read",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "read",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "read",
      [Module.ANALYTICS]: "read",
      [Module.BENEFICIARY_PORTAL]: "none",
      [Module.WOMEN_EMPOWERMENT]: "read",
      [Module.FAMILY_SCORE]: "read",
    },
    [Role.UNO]: {
      [Module.NATIONAL_DASHBOARD]: "none",
      [Module.DISTRICT_DASHBOARD]: "read",
      [Module.BENEFICIARY_MANAGEMENT]: "write",
      [Module.PAYMENT_DISBURSEMENT]: "read",
      [Module.FRAUD_DETECTION]: "read",
      [Module.TCB_MANAGEMENT]: "read",
      [Module.FIELD_OPERATIONS]: "write",
      [Module.SURVEYS]: "write",
      [Module.GRIEVANCES]: "write",
      [Module.DISASTER_MANAGEMENT]: "read",
      [Module.TRANSPARENCY_PORTAL]: "read",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "none",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "read",
      [Module.ANALYTICS]: "none",
      [Module.BENEFICIARY_PORTAL]: "none",
      [Module.WOMEN_EMPOWERMENT]: "read",
      [Module.FAMILY_SCORE]: "read",
    },
    [Role.SSO]: {
      [Module.NATIONAL_DASHBOARD]: "none",
      [Module.DISTRICT_DASHBOARD]: "read",
      [Module.BENEFICIARY_MANAGEMENT]: "write",
      [Module.PAYMENT_DISBURSEMENT]: "read",
      [Module.FRAUD_DETECTION]: "none",
      [Module.TCB_MANAGEMENT]: "none",
      [Module.FIELD_OPERATIONS]: "write",
      [Module.SURVEYS]: "write",
      [Module.GRIEVANCES]: "write",
      [Module.DISASTER_MANAGEMENT]: "none",
      [Module.TRANSPARENCY_PORTAL]: "read",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "none",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "read",
      [Module.ANALYTICS]: "none",
      [Module.BENEFICIARY_PORTAL]: "none",
      [Module.WOMEN_EMPOWERMENT]: "write",
      [Module.FAMILY_SCORE]: "write",
    },
    [Role.TCB_MANAGER]: {
      [Module.NATIONAL_DASHBOARD]: "none",
      [Module.DISTRICT_DASHBOARD]: "none",
      [Module.BENEFICIARY_MANAGEMENT]: "read",
      [Module.PAYMENT_DISBURSEMENT]: "none",
      [Module.FRAUD_DETECTION]: "none",
      [Module.TCB_MANAGEMENT]: "full",
      [Module.FIELD_OPERATIONS]: "none",
      [Module.SURVEYS]: "none",
      [Module.GRIEVANCES]: "read",
      [Module.DISASTER_MANAGEMENT]: "none",
      [Module.TRANSPARENCY_PORTAL]: "read",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "none",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "read",
      [Module.ANALYTICS]: "none",
      [Module.BENEFICIARY_PORTAL]: "none",
      [Module.WOMEN_EMPOWERMENT]: "none",
      [Module.FAMILY_SCORE]: "none",
    },
    [Role.FIELD_OFFICER]: {
      [Module.NATIONAL_DASHBOARD]: "none",
      [Module.DISTRICT_DASHBOARD]: "none",
      [Module.BENEFICIARY_MANAGEMENT]: "write",
      [Module.PAYMENT_DISBURSEMENT]: "none",
      [Module.FRAUD_DETECTION]: "none",
      [Module.TCB_MANAGEMENT]: "none",
      [Module.FIELD_OPERATIONS]: "write",
      [Module.SURVEYS]: "write",
      [Module.GRIEVANCES]: "read",
      [Module.DISASTER_MANAGEMENT]: "none",
      [Module.TRANSPARENCY_PORTAL]: "none",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "none",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "none",
      [Module.ANALYTICS]: "none",
      [Module.BENEFICIARY_PORTAL]: "none",
      [Module.WOMEN_EMPOWERMENT]: "none",
      [Module.FAMILY_SCORE]: "write",
    },
    [Role.ANALYST]: {
      [Module.NATIONAL_DASHBOARD]: "read",
      [Module.DISTRICT_DASHBOARD]: "read",
      [Module.BENEFICIARY_MANAGEMENT]: "read",
      [Module.PAYMENT_DISBURSEMENT]: "read",
      [Module.FRAUD_DETECTION]: "read",
      [Module.TCB_MANAGEMENT]: "read",
      [Module.FIELD_OPERATIONS]: "read",
      [Module.SURVEYS]: "read",
      [Module.GRIEVANCES]: "read",
      [Module.DISASTER_MANAGEMENT]: "read",
      [Module.TRANSPARENCY_PORTAL]: "read",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "read",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "full",
      [Module.ANALYTICS]: "full",
      [Module.BENEFICIARY_PORTAL]: "none",
      [Module.WOMEN_EMPOWERMENT]: "read",
      [Module.FAMILY_SCORE]: "read",
    },
    [Role.BENEFICIARY]: {
      [Module.NATIONAL_DASHBOARD]: "none",
      [Module.DISTRICT_DASHBOARD]: "none",
      [Module.BENEFICIARY_MANAGEMENT]: "none",
      [Module.PAYMENT_DISBURSEMENT]: "none",
      [Module.FRAUD_DETECTION]: "none",
      [Module.TCB_MANAGEMENT]: "none",
      [Module.FIELD_OPERATIONS]: "none",
      [Module.SURVEYS]: "none",
      [Module.GRIEVANCES]: "write",
      [Module.DISASTER_MANAGEMENT]: "none",
      [Module.TRANSPARENCY_PORTAL]: "read",
      [Module.USER_MANAGEMENT]: "none",
      [Module.ROLE_MANAGEMENT]: "none",
      [Module.AUDIT_LOG]: "none",
      [Module.SYSTEM_SETTINGS]: "none",
      [Module.REPORTS]: "none",
      [Module.ANALYTICS]: "none",
      [Module.BENEFICIARY_PORTAL]: "full",
      [Module.WOMEN_EMPOWERMENT]: "read",
      [Module.FAMILY_SCORE]: "read",
    },
  };

/**
 * Check if a role has any access (read, write, or full) to a module.
 */
export function hasPermission(role: RoleType, module: ModuleType): boolean {
  const level = permissionMatrix[role]?.[module];
  return level !== undefined && level !== "none";
}

/**
 * Get the specific permission level for a role/module combination.
 */
export function getPermissionLevel(
  role: RoleType,
  module: ModuleType
): PermissionLevel {
  return permissionMatrix[role]?.[module] ?? "none";
}

/**
 * Check if a role can write (write or full) to a module.
 */
export function canWrite(role: RoleType, module: ModuleType): boolean {
  const level = permissionMatrix[role]?.[module];
  return level === "write" || level === "full";
}

/**
 * Get all modules accessible to a role.
 */
export function getAccessibleModules(role: RoleType): ModuleType[] {
  const rolePermissions = permissionMatrix[role];
  if (!rolePermissions) return [];

  return (Object.entries(rolePermissions) as [ModuleType, PermissionLevel][])
    .filter(([, level]) => level !== "none")
    .map(([module]) => module);
}

/**
 * Role label translations for both locales.
 */
const roleLabels: Record<RoleType, Record<Locale, string>> = {
  [Role.SUPER_ADMIN]: {
    bn: "সুপার অ্যাডমিন",
    en: "Super Admin",
  },
  [Role.SECRETARY]: {
    bn: "সচিব",
    en: "Secretary",
  },
  [Role.DIRECTOR]: {
    bn: "পরিচালক",
    en: "Director",
  },
  [Role.DC]: {
    bn: "জেলা প্রশাসক (ডিসি)",
    en: "District Commissioner (DC)",
  },
  [Role.UNO]: {
    bn: "উপজেলা নির্বাহী অফিসার (ইউএনও)",
    en: "Upazila Executive Officer (UNO)",
  },
  [Role.SSO]: {
    bn: "সমাজসেবা অফিসার (এসএসও)",
    en: "Social Service Officer (SSO)",
  },
  [Role.TCB_MANAGER]: {
    bn: "টিসিবি ম্যানেজার",
    en: "TCB Manager",
  },
  [Role.FIELD_OFFICER]: {
    bn: "মাঠ কর্মকর্তা",
    en: "Field Officer",
  },
  [Role.ANALYST]: {
    bn: "বিশ্লেষক",
    en: "Analyst",
  },
  [Role.BENEFICIARY]: {
    bn: "সুবিধাভোগী",
    en: "Beneficiary",
  },
};

/**
 * Get a human-readable label for a role in the specified locale.
 */
export function getRoleLabel(role: RoleType, locale: Locale = "bn"): string {
  return roleLabels[role]?.[locale] ?? role;
}

// ============================================================
// ROLE HIERARCHY
// ============================================================

export type RoleScope = "national" | "district" | "upazila";

export interface RoleHierarchyEntry {
  level: number;
  canManage: RoleType[];
  scope: RoleScope;
  labelEn: string;
  labelBn: string;
}

/**
 * Role hierarchy constant matching the DB `roles` table.
 * Lower level number = higher authority.
 */
export const ROLE_HIERARCHY: Record<RoleType, RoleHierarchyEntry> = {
  [Role.SUPER_ADMIN]: {
    level: 1,
    canManage: [
      Role.SECRETARY,
      Role.DIRECTOR,
      Role.ANALYST,
      Role.DC,
      Role.UNO,
      Role.SSO,
      Role.TCB_MANAGER,
      Role.FIELD_OFFICER,
      Role.BENEFICIARY,
    ],
    scope: "national",
    labelEn: "Super Admin",
    labelBn: "সুপার অ্যাডমিন",
  },
  [Role.SECRETARY]: {
    level: 2,
    canManage: [Role.DIRECTOR, Role.ANALYST, Role.DC],
    scope: "national",
    labelEn: "Secretary",
    labelBn: "সচিব",
  },
  [Role.DIRECTOR]: {
    level: 3,
    canManage: [Role.ANALYST, Role.DC, Role.UNO, Role.TCB_MANAGER],
    scope: "national",
    labelEn: "Director",
    labelBn: "পরিচালক",
  },
  [Role.DC]: {
    level: 4,
    canManage: [Role.UNO, Role.SSO, Role.TCB_MANAGER, Role.FIELD_OFFICER],
    scope: "district",
    labelEn: "District Commissioner (DC)",
    labelBn: "জেলা প্রশাসক (ডিসি)",
  },
  [Role.UNO]: {
    level: 5,
    canManage: [Role.SSO, Role.FIELD_OFFICER],
    scope: "upazila",
    labelEn: "Upazila Executive Officer (UNO)",
    labelBn: "উপজেলা নির্বাহী অফিসার (ইউএনও)",
  },
  [Role.TCB_MANAGER]: {
    level: 5,
    canManage: [Role.FIELD_OFFICER],
    scope: "district",
    labelEn: "TCB Manager",
    labelBn: "টিসিবি ম্যানেজার",
  },
  [Role.SSO]: {
    level: 6,
    canManage: [Role.FIELD_OFFICER],
    scope: "upazila",
    labelEn: "Social Service Officer (SSO)",
    labelBn: "সমাজসেবা অফিসার (এসএসও)",
  },
  [Role.ANALYST]: {
    level: 7,
    canManage: [],
    scope: "national",
    labelEn: "Analyst",
    labelBn: "বিশ্লেষক",
  },
  [Role.FIELD_OFFICER]: {
    level: 8,
    canManage: [],
    scope: "upazila",
    labelEn: "Field Officer",
    labelBn: "মাঠ কর্মকর্তা",
  },
  [Role.BENEFICIARY]: {
    level: 9,
    canManage: [],
    scope: "upazila",
    labelEn: "Beneficiary",
    labelBn: "সুবিধাভোগী",
  },
};

/**
 * Check if myRole can manage targetRole based on the hierarchy.
 */
export function canManageRole(myRole: string, targetRole: string): boolean {
  const entry = ROLE_HIERARCHY[myRole as RoleType];
  if (!entry) return false;
  return entry.canManage.includes(targetRole as RoleType);
}

/**
 * Returns the list of roles that the given role can manage.
 */
export function getManageableRoles(role: string): RoleType[] {
  const entry = ROLE_HIERARCHY[role as RoleType];
  if (!entry) return [];
  return [...entry.canManage];
}

/**
 * Returns the hierarchy level for a role (lower = more authority).
 */
export function getRoleHierarchyLevel(role: string): number {
  const entry = ROLE_HIERARCHY[role as RoleType];
  return entry?.level ?? Infinity;
}
