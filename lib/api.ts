import { queryOptions } from "@tanstack/react-query";
import { http } from "../src/http";


async function getCurrentUser() {
  const data = await http("/get-session", {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (data.message === "No hay sesión activa.") {
    return null;
  }

  return data.data;
}

export const userQueryOptions = queryOptions({
  queryKey: ["get-current-user"],
  queryFn: getCurrentUser,
  staleTime: Infinity,
});
