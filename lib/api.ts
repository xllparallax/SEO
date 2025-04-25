import { queryOptions } from "@tanstack/react-query";
import { http } from "../src/http";


async function getCurrentUser() {
  const res = await http("/get-session", {
    method: "GET",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });

  const json = await res.json();

  if (json.message === "No hay sesión activa.") {
    return null;
  }

  return json;
}

export const userQueryOptions = queryOptions({
  queryKey: ["get-current-user"],
  queryFn: getCurrentUser,
  staleTime: Infinity,
});
