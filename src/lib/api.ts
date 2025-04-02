import { queryOptions } from "@tanstack/react-query";
import { authClient } from "../../lib/auth-client";

async function getCurrentUser() {
  const res = await authClient.getSession();

  console.log({ res });

  if (!res.data) {
    throw new Error("Server error");
  }

  return res.data;
}

export const userQueryOptions = queryOptions({
  queryKey: ["get-current-user"],
  queryFn: getCurrentUser,
  staleTime: Infinity,
  retry: 3,
  retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 30000),
});
