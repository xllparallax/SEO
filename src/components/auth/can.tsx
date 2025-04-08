/* eslint-disable @typescript-eslint/no-unused-vars */
import { authClient } from "../../../lib/auth-client"

const ROLES = ["super_admin", "admin", "editor", "viewer", "user"] as const;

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
  role?: Role;
  children: React.ReactNode;
};

const usePermissions = () => {
  const { data } = authClient.useSession();

  const hasScope = (scope: Scope) => {
    return data?.user?.scopes?.includes(scope);
  };

  const hasRole = (role: Role) => {
    return data?.user?.role === role;
  };

  return { hasScope, hasRole };
};

export const Can = ({ scope, role, children }: CanProps) => {
  const { hasScope, hasRole } = usePermissions();

  const allowed = (scope ? hasScope(scope) : false) || (role ? hasRole(role) : false);

  if (!allowed) return null;

  return <>{children}</>;
};