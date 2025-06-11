import { useAuth } from "../context/auth";
import { memo, useCallback, useMemo } from "react";

const ROLES = ["super_admin", "user", "admin", "editor", "viewer"] as const;

const SCOPES = [
  "read:users",
  "create:posts",
  "update:posts",
  "delete:comments",
] as const;

type Role = (typeof ROLES)[number];
type Scope = (typeof SCOPES)[number];

type CanProps = {
  scope?: Scope;
  role?: Role | Role[];
  children: React.ReactNode;
};

export const usePermissions = () => {
  const { data } = useAuth();

  const userRole = useMemo(() => data?.user?.role, [data?.user?.role]);
  const userScopes = useMemo(
    () => data?.user?.scopes || [],
    [data?.user?.scopes]
  );

  const hasScope = useCallback(
    (scope: Scope) => {
      return userScopes.includes(scope);
    },
    [userScopes]
  );

  const hasRole = useCallback(
    (role: Role | Role[]) => {
      if (Array.isArray(role)) {
        return role.includes(userRole as Role);
      }
      return userRole === role;
    },
    [userRole]
  );

  const canAccess = useCallback(
    (allowedRoles?: string | string[]) => {
      if (!allowedRoles) return true;

      const rolesArray = Array.isArray(allowedRoles)
        ? allowedRoles
        : [allowedRoles];

      return rolesArray.includes(userRole as string);
    },
    [userRole]
  );

  return { hasScope, hasRole, canAccess };
};

export const Can = memo(({ scope, role, children }: CanProps) => {
  const { hasScope, hasRole } = usePermissions();

  const allowed = useMemo(() => {
    if (!scope && !role) return true;

    if (scope && role) {
      return hasScope(scope) && hasRole(role);
    }

    return (scope && hasScope(scope)) || (role && hasRole(role));
  }, [scope, role, hasScope, hasRole]);

  if (!allowed) return null;

  return <>{children}</>;
});
