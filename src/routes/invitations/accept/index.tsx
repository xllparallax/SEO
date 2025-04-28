/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable react-hooks/exhaustive-deps */
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";

type InvitationSearch = {
  token: string;
};

export const Route = createFileRoute("/invitations/accept/")({
  component: AcceptInvitation,
  validateSearch: (search: Record<string, unknown>): InvitationSearch => {
    return { token: search.token as string };
  },
});

function AcceptInvitation() {
  const { token } = Route.useSearch();

  const acceptInvitation = async () => {
    if (!token) {
      throw new Error("❌ Token de invitación inválido.");
    }

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/auth/google?token=${token}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!response.ok) {
        throw new Error("❌ Error al aceptar la invitación.");
      }
      setTimeout(() => {
        window.location.href = "/";
      }, 3000);
    } catch (error: any) {
      throw new Error(error.message || "❌ Error de conexión.");
    }
  };

  const { isLoading } = useQuery({
    queryKey: ["acceptInvitation", token],
    queryFn: acceptInvitation,
    staleTime: Infinity,
    retry: false,
  });

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold">{isLoading && "Cargando..."}</h1>
    </div>
  );
}
