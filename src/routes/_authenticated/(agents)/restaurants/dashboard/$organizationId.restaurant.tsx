// Implementación mejorada para el estado del agente y manejo de carga

import { createFileRoute, useParams } from '@tanstack/react-router';
import ConversationList from '../../../../../components/restaurants/ConversationList';
import ActivityChart from '../../../../../components/chart/ActivityChart';
import StatCard from '../../../../../components/chart/StatCard';
import { Button } from '../../../../../components/ui/button';
import { conversations, metrics } from '../../../../../data/mockData';
import { Calendar, ContactRound, MessageSquare, CheckCircle, XCircle, AlertCircle, Loader2, TrendingUp, Users, Users2 } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../../../../../auth';
import { useQuery } from '@tanstack/react-query';

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/dashboard/$organizationId/restaurant',
)({
  component: RouteComponent,
});

interface DashboardStats {
  metrics: {
    conversations: number;
    resolutionRate: number;
    reservations: number;
    contacts: number;
    satisfaction: number;
  };
  activityData: {
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
      fill: boolean;
    }[];
  };
}

interface TopicData {
  topic: string;
  count: number;
}

interface TopTopicsResponse {
  topTopics: TopicData[];
}

interface RecentConversation {
  id: string;
  username: string;
  numberUser: string;
  lastMessage: string;
  lastMessageTime: string | null;
  lastMessageSender: string;
  status: string;
  conversationValue: string;
  messageCount: number;
  started: string | null;
  channel: string;
  restaurantId: string;
}

interface MetricsChange {
  value: number;
  change: {
    value: number;
    isPositive: boolean;
  };
}

interface OrganizationAgent {
  agentId: string;
  organizationId: string;
  nameOrganization: string;
  slug: string;
  provider: string;
  models: string;
  context: string;
  cost: number;
  isActiveChannelAgent: boolean;
}

interface AgentStatusProps {
  status?: string;
  isLoading?: boolean;
}

interface MetricsChangesResponse {
  metrics: {
    conversations: MetricsChange;
    resolutionRate: MetricsChange;
    reservations: MetricsChange;
    contacts: MetricsChange;
    satisfaction: MetricsChange;
  };
}

interface RecentConversation {
  id: string;
  username: string;
  numberUser: string;
  lastMessage: string;
  lastMessageTime: string | null;
  lastMessageSender: string;
  status: string;
  conversationValue: string;
  startTime: string;
  messageCount: number;
  started: string | null;
  channel: string;
  restaurantId: string;
  timestamp: string; // Added the missing property
}

// Hook personalizado para obtener cambios en métricas
function useMetricsChanges(organizationId: string | undefined, agentId: string | undefined) {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  return useQuery<MetricsChangesResponse>({
    queryKey: ["metricsChanges", agentId],
    queryFn: async () => {
      if (!agentId) throw new Error("No hay agentId disponible");

      console.log(`Obteniendo cambios en métricas para agente: ${agentId}`);
      const response = await axios.get(`${URL}/agents/dashboard/metrics-changes/${agentId}`);

      console.log("Cambios en métricas recibidos:", response.data);
      return response.data;
    },
    enabled: !!organizationId && !!agentId,
    retry: 2,
    staleTime: 5 * 60 * 1000,
  });
}

// Hook personalizado para obtener estadísticas del dashboard
function useDashboardStats(organizationId: string | undefined, agentId: string | undefined) {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  return useQuery<DashboardStats>({
    queryKey: ["dashboardStats", agentId],
    queryFn: async () => {
      if (!agentId) throw new Error("No hay agentId disponible");

      console.log(`Obteniendo estadísticas para agente: ${agentId}`);
      const response = await axios.get(`${URL}/agents/dashboard/stats/${agentId}`);

      console.log("Estadísticas recibidas:", response.data);
      return response.data;
    },
    enabled: !!organizationId && !!agentId,
    retry: 2,
    staleTime: 5 * 60 * 1000,
  });
}

// Hook personalizado para obtener temas principales
function useTopTopics(organizationId: string | undefined, agentId: string | undefined) {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  return useQuery<TopTopicsResponse>({
    queryKey: ["topTopics", agentId],
    queryFn: async () => {
      if (!agentId) throw new Error("No hay agentId disponible");

      console.log(`Obteniendo temas principales para agente: ${agentId}`);
      const response = await axios.get(`${URL}/agents/dashboard/topics/${agentId}`);

      console.log("Temas principales recibidos:", response.data);
      return response.data;
    },
    enabled: !!organizationId && !!agentId,
    retry: 2,
    staleTime: 5 * 60 * 1000,
  });
}

// Hook personalizado para obtener conversaciones recientes
function useRecentConversations(organizationId: string | undefined, agentId: string | undefined) {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  return useQuery<RecentConversation[]>({
    queryKey: ["recentConversations", agentId],
    queryFn: async () => {
      if (!agentId) throw new Error("No hay agentId disponible");

      console.log(`Obteniendo conversaciones recientes para agente: ${agentId}`);
      const response = await axios.get(`${URL}/agents/dashboard/recent-conversations/${agentId}?limit=3`);

      console.log("Conversaciones recientes recibidas:", response.data);
      return response.data;
    },
    enabled: !!organizationId && !!agentId,
    retry: 2,
    staleTime: 2 * 60 * 1000, // 2 minutos de caché para más frecuencia
  });
}

function RouteComponent() {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
  const { data } = useAuth();

  const agentId = data?.session?.activeAgentId || undefined
  const ORGANIZATION_ID = data?.session?.activeOrganizationId || undefined

  const { organizationId } = useParams({
    from: '/_authenticated/(agents)/restaurants/dashboard/$organizationId/restaurant',
  });

  // Obtener estadísticas del dashboard
  const {
    data: dashboardStats,
    isLoading: isLoadingStats,
    isError: isErrorStats
  } = useDashboardStats(ORGANIZATION_ID, agentId);

  // Consulta mejorada con TanStack Query
  const {
    data: agentInfo,
    isLoading: isLoadingAgentInfo,
    isError: isErrorAgentInfo,
    error: errorAgentInfo
  } = useQuery<OrganizationAgent[]>({
    queryKey: ["agentConfig", ORGANIZATION_ID],
    queryFn: async () => {
      if (!ORGANIZATION_ID) throw new Error("No hay organizationId");
      console.log(`Obteniendo información para organización: ${ORGANIZATION_ID}`);
      const response = await axios.get(`${URL}/agents/organization/info/${ORGANIZATION_ID}`);
      console.log("Datos recibidos:", response.data);
      return response.data;
    },
    enabled: !!ORGANIZATION_ID,
    retry: 2,
    staleTime: 5 * 60 * 1000, // 5 minutos de caché
  });

  // Obtener cambios en métricas
  const {
    data: metricsChanges,
    isLoading: isLoadingChanges,
    isError: isErrorChanges
  } = useMetricsChanges(ORGANIZATION_ID, agentId);

  // Obtener temas principales
  const {
    data: topTopics,
    isLoading: isLoadingTopics,
    isError: isErrorTopics
  } = useTopTopics(ORGANIZATION_ID, agentId);

  // Obtener conversaciones recientes
  const {
    data: recentConversations,
    isLoading: isLoadingConversations,
    isError: isErrorConversations
  } = useRecentConversations(ORGANIZATION_ID, agentId);

  // Estado de carga y error global
  const isLoading = isLoadingStats || isLoadingAgentInfo || isLoadingChanges || isLoadingTopics || isLoadingConversations;
  const isError = isErrorStats || isErrorAgentInfo || isErrorChanges || isErrorTopics || isErrorConversations;

  const AgentStatus = ({ status, isLoading = false }: AgentStatusProps) => {
    if (isLoading) {
      return (
        <div className="p-4 bg-blue-50 rounded-md border border-blue-200">
          <div className="flex items-center">
            <Loader2 className="h-4 w-4 text-blue-500 mr-2 animate-spin" />
            <p className="text-sm font-medium text-blue-800">Cargando estado del agente...</p>
          </div>
          <p className="text-xs text-blue-700 mt-1">Verificando canales</p>
        </div>
      );
    }

    if (status === undefined) {
      return (
        <div className="p-4 bg-gray-50 rounded-md border border-gray-200">
          <div className="flex items-center">
            <AlertCircle className="h-4 w-4 text-gray-500 mr-2" />
            <p className="text-sm font-medium text-gray-800">Estado desconocido</p>
          </div>
          <p className="text-xs text-gray-700 mt-1">No se pudo obtener información del agente</p>
        </div>
      );
    }

    // Si está activo (valor es "activate")
    if (status === "activate") {
      return (
        <div className="p-4 bg-green-50 rounded-md border border-green-200">
          <div className="flex items-center">
            <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
            <p className="text-sm font-medium text-green-800">Agente IA activado</p>
          </div>
          <p className="text-xs text-green-700 mt-1">En operacion</p>
        </div>
      );
    }

    // Si está inactivo (valor es "desactivate")
    if (status === "desactivate") {
      return (
        <div className="p-4 bg-red-50 rounded-md border border-red-200">
          <div className="flex items-center">
            <XCircle className="h-4 w-4 text-red-500 mr-2" />
            <p className="text-sm font-medium text-red-800">Agente IA desactivado</p>
          </div>
          <p className="text-xs text-red-700 mt-1">Sin operaciones activas</p>
        </div>
      );
    }

    // Para cualquier otro valor no esperado
    return (
      <div className="p-4 bg-orange-50 rounded-md border border-orange-200">
        <div className="flex items-center">
          <AlertCircle className="h-4 w-4 text-orange-500 mr-2" />
          <p className="text-sm font-medium text-orange-800">Estado no reconocido: {status}</p>
        </div>
        <p className="text-xs text-orange-700 mt-1">Valor no esperado</p>
      </div>
    );
  };

  if (isErrorAgentInfo && !agentInfo) {
    return (
      <div className="flex flex-col p-6 gap-4 h-full">
        <div className="bg-red-50 border border-red-200 rounded p-6 text-center">
          <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-red-800 mb-2">Error al cargar datos</h2>
          <p className="text-red-700">
            {errorAgentInfo instanceof Error ? errorAgentInfo.message : "Ocurrió un error al obtener la información del agente."}
          </p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => window.location.reload()}
          >
            Reintentar
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col p-6 gap-4 h-full">
      {/* Estado general de carga */}
      {/* {isLoading && (
        <div className="bg-blue-50 border border-blue-200 rounded p-3 mb-4">
          <div className="flex items-center justify-center">
            <Loader2 className="h-5 w-5 text-blue-500 mr-2 animate-spin" />
            <p className="text-blue-700">Cargando información del restaurante...</p>
          </div>
        </div>
      )} */}

      {/* Banner con nombre dinámico */}
      <div className='flex flex-col'>
        <div className="relative mb-12 p-4 md:p-6 rounded-3xl overflow-hidden -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/90 to-purple-600/90 animate-gradient"></div>
          <div className="absolute inset-0">
            <svg
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              viewBox="0 0 1280 720"
            >
              <g className="wave" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2">
                <path d="M0,160 C320,300,420,300,740,160 C1060,20,1120,20,1280,160 V720 H0 V160 Z" />
              </g>
              <g className="wave" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="2">
                <path d="M0,220 C320,360,420,360,740,220 C1060,80,1120,80,1280,220 V720 H0 V220 Z" />
              </g>
              <g className="wave" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2">
                <path d="M0,280 C320,420,420,420,740,280 C1060,140,1120,140,1280,280 V720 H0 V280 Z" />
              </g>
            </svg>
          </div>
          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              ¡Bienvenido{agentInfo && agentInfo.length > 0 ? ` a ${agentInfo[0].nameOrganization}` : ''}! 👋
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl">
              Descripción general de la actividad del agente de IA de su restaurante
            </p>
          </div>
        </div>
      </div>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        <StatCard
          title="Conversaciones"
          value={metricsChanges?.metrics.conversations.value || 0}
          icon={<MessageSquare size={24} />}
          change={metricsChanges?.metrics.conversations.change || { value: 0, isPositive: true }}
        />
        <StatCard
          title="Tasa de resolución"
          value={`${metricsChanges?.metrics.resolutionRate.value.toFixed(1) || 0}%`}
          icon={<TrendingUp size={24} />}
          change={metricsChanges?.metrics.resolutionRate.change || { value: 0, isPositive: true }}
        />
        <StatCard
          title="Contactos"
          value={metricsChanges?.metrics.contacts.value || 0}
          icon={<Users2 size={24} />}
          change={metricsChanges?.metrics.contacts.change || { value: 0, isPositive: true }}
        />
      </div>

      {/* Gráfico de actividad y temas principales */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <ActivityChart
          title="Actividad de conversación"
          // data={activityData}
          data={dashboardStats?.activityData || {
            labels: ['Lun', 'Mar', 'Mie', 'Jue', 'Vie', 'Sab', 'Dom'],
            datasets: [
              {
                label: 'Conversaciones',
                data: [0, 0, 0, 0, 0, 0, 0],
                borderColor: '#1E3A8A',
                backgroundColor: 'rgba(30, 58, 138, 0.1)',
                fill: true,
              },
            ],
          }}
          className="lg:col-span-2"
        />

        <div className="bg-white rounded-card shadow-card p-6">
          <h3 className="text-lg font-semibold text-text-dark mb-4">Temas principales</h3>
          <div className="space-y-4">
            {topTopics?.topTopics && topTopics.topTopics.length > 0 ? (
              topTopics.topTopics.map((topic, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-text-dark">{topic.topic}</span>
                    <span className="text-sm text-text-light">{topic.count}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-indigo-600 h-1.5 rounded-full"
                      style={{
                        width: `${(topic.count / Math.max(...topTopics.topTopics.map(t => t.count)) * 100).toFixed(0)}%`,
                      }}
                    ></div>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500">No hay datos de temas disponibles</p>
            )}
          </div>
        </div>
      </div>

      {/* Lista de conversaciones y acciones rápidas */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {isLoadingConversations ? (
            <div className="bg-white rounded-lg shadow-sm p-6 flex justify-center items-center">
              <Loader2 className="h-6 w-6 text-blue-500 mr-2 animate-spin" />
              <p className="text-gray-500">Cargando conversaciones recientes...</p>
            </div>
          ) : recentConversations && recentConversations.length > 0 ? (
            <div className="bg-white rounded-lg shadow-sm p-4">
              <h3 className="text-lg font-semibold text-text-dark mb-4 px-2">Conversaciones recientes</h3>
              <ConversationList
                conversations={recentConversations.map(conv => ({
                  id: conv.id,
                  restaurantId: conv.restaurantId,
                  channel: ["whatsapp", "facebook", "web", "instagram"].includes(conv.channel) ? conv.channel as "whatsapp" | "facebook" | "web" | "instagram" : "whatsapp",
                  customerName: conv.username, // mapped from `username`
                  status: conv.status as "active" | "resolved" | "transferred",
                  startTime: conv.started ?? new Date().toISOString(),
                  lastMessageTime: conv.timestamp && !isNaN(new Date(conv.timestamp).getTime())
                    ? conv.timestamp
                    : new Date().toISOString(),
                  messages: conv.messageCount,
                  topic: undefined, 
                }))}
                onSelect={(id) => console.log('Selected conversation:', id)}
              />
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-6 text-center">
              <p className="text-gray-500">No hay conversaciones recientes</p>
            </div>
          )}
        </div>

        <div className="bg-white rounded-card shadow-card p-6">
          <h3 className="text-lg font-semibold text-text-dark mb-4">Acciones rápidas</h3>
          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start"
              as="link"
              to="/restaurants/messages"
              icon={<MessageSquare size={18} />}
            >
              Ver todas las conversaciones
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              as="link"
              to="/restaurants/contacts"
              icon={<ContactRound size={18} />}
            >
              Ver todos los contactos
            </Button>
          </div>

          {/* Estado del agente con componente dinámico */}
          <h3 className="text-lg font-semibold text-text-dark mt-6 mb-4">Estado del agente</h3>
          <div className='flex gap-2 flex-col'>
            <AgentStatus
              status={agentInfo?.[0]?.isActiveChannelAgent ? "activate" : "desactivate"}
              isLoading={isLoading}
            />
          </div>

          {/* Información adicional del agente si está disponible */}
          {/* {agentInfo && agentInfo.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Detalles del agente</h4>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-gray-50 p-2 rounded">
                  <span className="block text-gray-500">Proveedor</span>
                  <span className="font-medium">{agentInfo[0].provider}</span>
                </div>
                <div className="bg-gray-50 p-2 rounded">
                  <span className="block text-gray-500">Modelo</span>
                  <span className="font-medium">{agentInfo[0].models}</span>
                </div>
              </div>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}