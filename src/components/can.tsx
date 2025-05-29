import { useAuth } from "../context/auth";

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

const usePermissions = () => {
  const { data } = useAuth();

  const hasScope = (scope: Scope) => {
    return data?.user?.scopes.includes(scope);
  };

  const hasRole = (role: Role | Role[]) => {
    if (Array.isArray(role)) {
      return role.includes(data?.user?.role as Role);
    }
    return data?.user?.role === role;
  };

  return { hasScope, hasRole };
};

export const Can = ({ scope, role, children }: CanProps) => {
  const { hasScope, hasRole } = usePermissions();

  const allowed = (scope && hasScope(scope)) || (role && hasRole(role));

  if (!allowed) return null;

  return <>{children}</>;
};
