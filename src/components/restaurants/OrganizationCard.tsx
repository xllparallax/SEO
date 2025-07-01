import { LuExternalLink, LuMessageSquare } from "react-icons/lu";
import Card, { CardContent } from './Card'
import Badge from "./Bagde";
import { Button } from "../ui/button";

interface Agent {
  agentId: string;
  nameOrganization: string;
  provider: string;
  models: string;
  logo?: string | null;
  status?: string | null;
  createdAt: string;
}

interface AgentCardProps {
  agent: Agent;
  onView: (id: string) => void;
}

export function OrganizationCard({ agent, onView }: AgentCardProps) {
  const getStatusBadge = (status?: string | null) => {
    switch (status) {
      case "activate":
        return <Badge variant="success">Activo</Badge>;
      case "desactivate":
        return <Badge variant="error">Inactivo</Badge>;
      default:
        return <Badge variant="warning">Pendiente</Badge>;
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("es-ES", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(date);
  };

  return (
    <Card className="w-full max-w-sm">
      <CardContent className="p-0">
        <div className="relative h-16 bg-gradient-to-r from-[#1E3A8A] via-[#1E40AF] to-[#7E22CE] rounded-t-lg">
          <div className="absolute -bottom-6 left-3">
            {agent.logo ? (
              <img
                src={agent.logo}
                alt={agent.nameOrganization}
                className="w-12 h-12 rounded-md border-2 border-white bg-white object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-md border-2 border-white bg-slate-100 dark:bg-gray-500 dark:text-white flex items-center justify-center text-primary font-bold text-lg">
                {agent.nameOrganization.charAt(0) || "+"}
              </div>
            )}
          </div>
        </div>

        <div className="pt-8 px-3 pb-3">
          <div className="flex justify-between items-start mb-3">
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-semibold text-text-dark truncate">
                {agent.nameOrganization}
              </h3>
              <p className="text-xs text-text-light truncate">
                {agent.provider} - {agent.models}
              </p>
            </div>
            <div className="ml-2 flex-shrink-0">
              {getStatusBadge(agent.status)}
            </div>
          </div>

          <div className="mb-3">
            <p className="text-xs text-text-light">Creado</p>
            <p className="text-sm font-medium">{formatDate(agent.createdAt)}</p>
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center text-xs text-text-light">
              <LuMessageSquare size={14} className="mr-1" />
              <span>Detalles</span>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="cursor-pointer dark:bg-indigo-600 dark:text-white hover:text-white text-xs px-2 py-1"
              onClick={() => onView(agent.agentId)}
              icon={<LuExternalLink size={12} className="ml-1" />}
            >
              Ver
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
