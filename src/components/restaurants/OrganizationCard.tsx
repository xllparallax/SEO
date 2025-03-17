import { LuExternalLink, LuMessageSquare } from "react-icons/lu";
import Card, { CardContent } from "../ui/card";
import Badge from "../ui/badge";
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

const AgentCard: React.FC<AgentCardProps> = ({ agent, onView }) => {
  const getStatusBadge = (status?: string | null) => {
    switch (status) {
      case "active":
        return <Badge variant="success">Activo</Badge>;
      case "inactive":
        return <Badge variant="error">Inactivo</Badge>;
      case "pending":
        return <Badge variant="warning">Pendiente</Badge>;
      default:
        return <Badge variant="default">Desconocido</Badge>;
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
    <Card className="h-full">
      <CardContent className="p-0">
        <div className="relative h-32 bg-gradient-to-r from-[#1E3A8A] via-[#1E40AF] to-[#7E22CE] rounded-t-lg">
          <div className="absolute -bottom-8 left-4">
            {agent.logo ? (
              <img
                src={agent.logo}
                alt={agent.nameOrganization}
                className="w-16 h-16 rounded-md border-2 border-white bg-white object-cover"
              />
            ) : (
              <div className="w-16 h-16 rounded-md border-2 border-white bg-white flex items-center justify-center text-primary font-bold text-xl">
                {agent.nameOrganization.charAt(0)}
              </div>
            )}
          </div>
        </div>

        <div className="pt-10 px-4 pb-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="text-lg font-semibold text-text-dark">
                {agent.nameOrganization}
              </h3>
              <p className="text-sm text-text-light">
                {agent.provider} - {agent.models}
              </p>
            </div>
            {getStatusBadge(agent.status)}
          </div>

          <div className="mt-4">
            <p className="text-text-light">Creado</p>
            <p className="font-medium">{formatDate(agent.createdAt)}</p>
          </div>

          <div className="mt-4 flex justify-between items-center">
            <div className="flex items-center text-sm text-text-light">
              <LuMessageSquare size={16} className="mr-1" />
              <span>Detalles</span>
            </div>
            <Button
              variant="outline"
              className="cursor-pointer hover:bg-[#3e235e] hover:text-white"
              onClick={() => onView(agent.agentId)}
            >
              Ver <LuExternalLink size={14} className="ml-1" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AgentCard;
