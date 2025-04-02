import { queryOptions } from "@tanstack/react-query";
import axios from "axios";

async function getCurrentUser() {
  const res = await axios(
    `${import.meta.env.VITE_API_BASE_URL}/api/auth/get-session`,
    {
      withCredentials: true,
    }
  );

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
