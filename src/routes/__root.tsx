import { type QueryClient } from "@tanstack/react-query";
import { createRootRouteWithContext } from "@tanstack/react-router";
import { AuthData } from "../auth";

interface MyRouterContext {
  queryClient: QueryClient;
  auth: AuthData;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({});
