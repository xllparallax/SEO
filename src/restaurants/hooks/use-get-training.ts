import { useQuery } from "@tanstack/react-query";
import { http } from "../../http";

export function getAllTraining(organizationId: string) {

  return useQuery({
    queryKey: ["get-all-training", organizationId],
    queryFn: async () => {
      try {
        const response = await http(`/trainings/${organizationId}/all-trainings`, {
          method: 'GET'
        })
        return response
      } catch (error) {
        console.error("Error durante la peticion (fetch):", error);
        throw error;
      }
    }
  })

} 