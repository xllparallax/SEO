import { queryOptions } from "@tanstack/react-query";
import { authClient } from "../../lib/auth-client";

async function getCurrentUser() {
  const res = await authClient.getSession();

  if (res?.error?.status === 401 || res?.error?.status === 403) {
    throw new Error("Server error");
  }

  return res.data;
}

export const userQueryOptions = queryOptions({
  queryKey: ["get-current-user"],
  queryFn: getCurrentUser,
  staleTime: Infinity,
});
