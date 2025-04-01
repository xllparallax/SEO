import { queryOptions } from "@tanstack/react-query";
import { authClient } from "../../lib/auth-client";

async function getCurrentUser() {
  const res = await authClient.getSession();

  if (res?.error?.status === 401 || res?.error?.status === 403) {
    throw new Error("Server error");
  }

  console.log("res: ", res.data)
  return res.data;

  // If you want to add memberships or other data, you might need to fetch them separately
  // const membershipsRes = await fetch('http://localhost:3000/user/account', {
  //   credentials: 'include' // Important for maintaining session
  // });

  // const memberships = await membershipsRes.json();

  // console.log("res: ", res.data)
  // console.log("membership: ", memberships)

  // return {
  //   ...res.data,
  //   memberships
  // };
}

export const userQueryOptions = queryOptions({
  queryKey: ["get-current-user"],
  queryFn: getCurrentUser,
  staleTime: Infinity,
});
