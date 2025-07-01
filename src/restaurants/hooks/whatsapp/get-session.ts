import { useQuery } from "@tanstack/react-query";
import { http } from "../../http"; 

export function useSessionData() {
  const sessionAuth = useQuery({
    queryKey: ["get-session-auth"],
    queryFn: async () => {
      try {
        const response = await http(`/trainings/get/auth/crm`, {
          method: 'GET'
        });
        const token = response.data?.data?.tokens?.accessToken;

        return token;
      } catch (error) {
        console.error("Error durante la petición (fetch):", error);
        throw error;
      }
    }
  });

  return {
    sessionAuth
  };
}
