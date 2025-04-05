import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

import axios from "axios";
import { Agent } from "../../../../types";
import { OrganizationCard } from "../../../../components/restaurants/OrganizationCard";

export const Route = createFileRoute("/_authenticated/(agents)/restaurants/")({
  component: RouteComponent,
});

function RouteComponent() {
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const response = await axios.get("http://localhost:3000/agents");
        setAgents(response.data);
      } catch (error) {
        console.error("Error cargando los agentes:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAgents();
  }, []);

  const handleViewAgent = (agentId: string) => {
    navigate({ to: `/restaurants/agents/${agentId}/config` });
  };

  return (
    <>
      <div className="container mx-auto p-6">
        <div className="flex flex-col items-center justify-center mb-6 lg:flex-row lg:justify-between">
          <div className="flex flex-col items-center sm:items-start">
            <h1 className="text-2xl font-semibold">Configuración de Agentes</h1>
            <p className="text-gray-500 text-center">
              Gestiona los agentes de IA registrados
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full text-center py-12">
              <p className="text-text-light">Cargando agentes...</p>
            </div>
          ) : agents.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-text-light">
                No se encontraron agentes disponibles
              </p>
            </div>
          ) : (
            agents.map((agent) => (
              <OrganizationCard
                key={agent.agentId}
                agent={agent}
                onView={handleViewAgent}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}
