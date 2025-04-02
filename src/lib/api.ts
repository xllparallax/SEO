import { queryOptions } from "@tanstack/react-query";
import { authClient } from "../../lib/auth-client";

async function getCurrentUser() {
  const res = await authClient.getSession({
    fetchOptions: {
      credentials: "include",
    },
  });

  if (!res.data) {
    return null;
  }

  return res.data;
}

export const userQueryOptions = queryOptions({
  queryKey: ["get-current-user"],
  queryFn: getCurrentUser,
  staleTime: Infinity,
});
