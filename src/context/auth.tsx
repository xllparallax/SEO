import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, createContext } from "react";
import { router } from "../main";
import { getSession } from "../services/session";

type Session = {
  id: string;
  userId: string;
  token: string;
  expiresAt: string;
  activeOrganizationId: string | null;
  activeAgentId: string | null;
};

type User = {
  id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image: string | null;
  role: string;
  createdAt: string;
  updatedAt: string;
  roleId: string | null;
  scopes: string[];
};

type AuthState =
  | { data: null; status: "PENDING" }
  | { data: null; status: "UNAUTHENTICATED" }
  | {
      data: {
        session: Session | null;
        user: User | null;
      } | null;
      status: "AUTHENTICATED";
    };

export type SessionState = {
  data: { session: Session | null; user: User | null } | null;
  isPending: boolean;
  error: Error | null;
};

type AuthUtils = {
  ensureData: () => Promise<
    | {
        session: Session | null;
        user: User | null;
      }
    | undefined
  >;
};

export type AuthData = AuthState & AuthUtils;

const AuthContext = createContext<AuthData | null>(null);

export function authOptions() {
  return queryOptions({
    queryKey: ["auth"],
    queryFn: async () => {
      console.log("🔄 Auth query: Checking session...");
      const userAgent = navigator.userAgent;
      const isSafari = userAgent.includes("Safari") && !userAgent.includes("Chrome");
      
      console.log("🌍 Browser info:", {
        userAgent,
        isSafari,
        cookies: document.cookie || "No cookies visible",
      });
      
      const data = await getSession();
      
      console.log("🔐 Session response:", data);

      if (data.message === "No hay sesión activa.") {
        console.log("⚠️ No active session found");
        return null;
      }

      console.log("✅ Session data retrieved:", data.data);
      return data.data;
    },
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
    retry: false,
  });
}

export function useAuthQuery() {
  return useQuery(authOptions());
}

export function useAuth(): AuthData {
  const userQuery = useAuthQuery();
  const queryClient = useQueryClient();

  useEffect(() => {
    router.invalidate();
  }, [userQuery.data]);

  const utils: AuthUtils = {
    ensureData: () => {
      return queryClient.ensureQueryData(authOptions());
    },
  };

  switch (true) {
    case userQuery.isPending:
      return { ...utils, data: null, status: "PENDING" };

    case !userQuery.data:
      return { ...utils, data: null, status: "UNAUTHENTICATED" };

    default:
      return { ...utils, data: userQuery.data, status: "AUTHENTICATED" };
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data, ensureData, status } = useAuth();

  const authValue: AuthData = { data, ensureData, status } as AuthData;

  return (
    <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
  );
}
