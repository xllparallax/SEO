import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/collections/")({
  component: RouteComponent,
});

const fetchUserConnectedAutomation = async () => {
  const response = await fetch(
    `http://localhost:3000/automations/connected-automation`,
    {
      credentials: "include",
    }
  );
  if (!response.ok) throw new Error("No hay automatización conectada");
  return response.json();
};

function RouteComponent() {
  const { data, error, isLoading } = useQuery({
    queryKey: ["connectedAutomation"],
    queryFn: fetchUserConnectedAutomation,
  });

  if (isLoading) return <div>Cargando...</div>;

  if (error)
    return (
      <div className="text-red-500">Error: No hay automatización conectada</div>
    );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">
        Automatización: {data.automationName}
      </h1>
      <p className="mt-2">
        Actualmente conectado a: <strong>{data.cmsName}</strong>
      </p>
    </div>
  );
}
