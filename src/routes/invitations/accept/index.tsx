/* eslint-disable react-hooks/exhaustive-deps */
import { createFileRoute, redirect } from "@tanstack/react-router";
import { verifyInvitation } from "../../../../lib/invitation";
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

  // Función que realiza la solicitud de aceptación de la invitación
  const acceptInvitation = async (): Promise<string> => {
    if (!token) {
      throw new Error("❌ Token de invitación inválido.");
    }

    try {
      // Verificar la invitación primero
      await verifyInvitation(token);

      // Aceptar la invitación en el backend
      const response = await fetch(
        `http://localhost:3000/invitations/accept?token=${token}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      if (!response.ok) {
        throw new Error("❌ Error al aceptar la invitación.");
      }

      return "✅ Invitación aceptada. Ya puedes iniciar sesión.";
    } catch (error) {
      throw new Error(error.message || "❌ Error de conexión.");
    }
  };

  // Uso de TanStack Query para ejecutar solo una vez la verificación
  const {
    data: message,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["acceptInvitation", token],
    queryFn: acceptInvitation,
    staleTime: Infinity,
    retry: false,
  });

  if (message) {
    setTimeout(() => {
      window.location.href = "/";
    }, 3000);
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <h1 className="text-2xl font-bold">
        {isLoading
          ? "Procesando invitación..."
          : error
            ? error.message
            : message}
      </h1>
    </div>
  );
}
