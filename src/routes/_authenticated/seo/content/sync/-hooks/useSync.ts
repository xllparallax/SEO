import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as syncService from "../-services/index";
import {
  AlertNotification,
  SuccessNotification,
} from "../../../../../../components/ui/alerts";

const useSync = () => {
  const queryClient = useQueryClient();

  const { data, isFetching } = useQuery({
    queryKey: ["sync"],
    queryFn: syncService.getIntegrations,
    retry: 2,
    refetchOnWindowFocus: false,
  });

  const { mutate, isPending: syncing } = useMutation({
    mutationFn: (variables: Record<string, any>) => syncService.sync(variables),
    onSuccess: () => {
      SuccessNotification({ message: "Horario creado correctamente." });
    },
    onError: () => {
      AlertNotification({ message: "Error al crear el horario." });
    },
  });

  return { integrations: data ?? [], isFetching, syncing };
};

export default useSync;
