import { useQuery } from "@tanstack/react-query";
import { http } from "../http";

export function useWhatsTrigger(organizationId: string) {

  const useListParticipantQuery = useQuery({
    queryKey: ["get-all-userListTrigger", organizationId],
    queryFn: async () => {
      try {
        const response = await http(`/trainings/list/participants/${organizationId}`, {
          method: 'GET'
        })
        return response
      } catch (error) {
        console.error("Error durante la peticion (fetch):", error);
        throw error;
      }
    }
  })

  const useListTrainigsQuery = useQuery({
    queryKey: ["get-all-trainigsListTrigger", organizationId],
    queryFn: async () => {
      try {
        const response = await http(`/trainings/${organizationId}/all-trainings-structured`, {
          method: 'GET'
        })
        return response
      } catch (error) {
        console.error("Error durante la peticion (fetch):", error);
        throw error;
      }
    }
  })


  return {
    useListParticipantQuery,
    useListTrainigsQuery
  }
}

