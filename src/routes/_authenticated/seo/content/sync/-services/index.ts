import { apiClient } from "../../../../../../http";
import { IIntegration } from "../-interfaces/sync.interface";
import { QueryClient, QueryMeta } from "@tanstack/react-query";

interface IQueryConfig {
  client: QueryClient;
  queryKey: string[];
  signal: AbortSignal;
  meta: QueryMeta | undefined;
  pageParam?: unknown;
  direction?: unknown;
}

const getIntegrations = async ({ signal }: IQueryConfig) => {
  try {
    const { data } = await apiClient.get<[IIntegration]>("/integrations", {
      signal,
    });
    return data;
  } catch (error) {
    throw error;
  }
};

const sync = async (variables: Record<string, any>) => {
  try {
    const { data } = await apiClient.post<IIntegration>(`/integrations/sync`, {
      ...variables,
    });
    return data;
  } catch (error) {
    throw error;
  }
};

export { getIntegrations, sync };
