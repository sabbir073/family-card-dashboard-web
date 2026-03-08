"use client";

import { useSession } from "next-auth/react";
import { useMemo } from "react";
import {
  type RoleType,
  type ModuleType,
  hasPermission,
  getAccessibleModules,
  getPermissionLevel,
  type PermissionLevel,
  ROLE_HIERARCHY,
  canManageRole,
  getManageableRoles,
} from "./roles";
import { routeToModule, roleDefaultRoute, getModuleForRoute } from "./permissions";

interface RoleInfo {
  role: RoleType | null;
  districtId: string | null;
  upazilaId: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

/**
 * Returns the current user's role and location assignment from the session.
 */
export function useRole(): RoleInfo {
  const { data: session, status } = useSession();

  return useMemo(
    () => ({
      role: (session?.user as { role?: RoleType })?.role ?? null,
      districtId:
        (session?.user as { district_id?: string })?.district_id ?? null,
      upazilaId:
        (session?.user as { upazila_id?: string })?.upazila_id ?? null,
      isLoading: status === "loading",
      isAuthenticated: status === "authenticated",
    }),
    [session, status]
  );
}

/**
 * Check if the current user has permission for a specific module.
 */
export function usePermission(module: ModuleType): {
  hasAccess: boolean;
  level: PermissionLevel;
  isLoading: boolean;
} {
  const { role, isLoading } = useRole();

  return useMemo(
    () => ({
      hasAccess: role ? hasPermission(role, module) : false,
      level: role ? getPermissionLevel(role, module) : "none",
      isLoading,
    }),
    [role, module, isLoading]
  );
}

/**
 * Returns all routes the current user can access, plus their default landing route.
 */
export function useAccessibleRoutes(): {
  routes: string[];
  defaultRoute: string;
  modules: ModuleType[];
  isLoading: boolean;
} {
  const { role, isLoading } = useRole();

  return useMemo(() => {
    if (!role) {
      return {
        routes: [],
        defaultRoute: "/login",
        modules: [],
        isLoading,
      };
    }

    const modules = getAccessibleModules(role);
    const routes = Object.entries(routeToModule)
      .filter(([, module]) => modules.includes(module))
      .map(([route]) => route);

    return {
      routes,
      defaultRoute: roleDefaultRoute[role] ?? "/",
      modules,
      isLoading,
    };
  }, [role, isLoading]);
}

/**
 * Check if the current user can access a specific route path.
 */
export function useRoutePermission(pathname: string): {
  canAccess: boolean;
  isLoading: boolean;
} {
  const { role, isLoading } = useRole();

  return useMemo(() => {
    if (!role) return { canAccess: false, isLoading };

    const module = getModuleForRoute(pathname);
    if (!module) return { canAccess: true, isLoading }; // No module mapping = allow

    return {
      canAccess: hasPermission(role, module),
      isLoading,
    };
  }, [role, pathname, isLoading]);
}

/**
 * Returns the list of roles the current user can manage based on ROLE_HIERARCHY.
 */
export function useManageableRoles(): {
  manageableRoles: RoleType[];
  isLoading: boolean;
} {
  const { role, isLoading } = useRole();

  return useMemo(() => {
    if (!role) return { manageableRoles: [], isLoading };
    return {
      manageableRoles: getManageableRoles(role),
      isLoading,
    };
  }, [role, isLoading]);
}

/**
 * Checks if the current user can manage a target user based on
 * both role hierarchy AND geographic scope.
 */
export function useCanManageUser(targetUser: {
  role: string;
  district_id?: number | string | null;
  upazila_id?: number | string | null;
}): { canManage: boolean; isLoading: boolean } {
  const { role, districtId, upazilaId, isLoading } = useRole();

  return useMemo(() => {
    if (!role) return { canManage: false, isLoading };

    // Check role hierarchy first
    if (!canManageRole(role, targetUser.role)) {
      return { canManage: false, isLoading };
    }

    // Check geographic scope
    const myHierarchy = ROLE_HIERARCHY[role];
    if (!myHierarchy) return { canManage: false, isLoading };

    if (myHierarchy.scope === "national") {
      // National scope has no geographic restriction
      return { canManage: true, isLoading };
    }

    if (myHierarchy.scope === "district") {
      // Must match district_id
      if (
        districtId &&
        targetUser.district_id &&
        String(districtId) !== String(targetUser.district_id)
      ) {
        return { canManage: false, isLoading };
      }
      return { canManage: true, isLoading };
    }

    if (myHierarchy.scope === "upazila") {
      // Must match both district_id and upazila_id
      if (
        districtId &&
        targetUser.district_id &&
        String(districtId) !== String(targetUser.district_id)
      ) {
        return { canManage: false, isLoading };
      }
      if (
        upazilaId &&
        targetUser.upazila_id &&
        String(upazilaId) !== String(targetUser.upazila_id)
      ) {
        return { canManage: false, isLoading };
      }
      return { canManage: true, isLoading };
    }

    return { canManage: false, isLoading };
  }, [role, districtId, upazilaId, targetUser.role, targetUser.district_id, targetUser.upazila_id, isLoading]);
}
