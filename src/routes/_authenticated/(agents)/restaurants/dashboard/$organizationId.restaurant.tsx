import { createFileRoute, useParams } from '@tanstack/react-router';
import ConversationList from '../../../../../components/restaurants/ConversationList';
import ActivityChart from '../../../../../components/restaurants/chart/ActivityChart';
import StatCard from '../../../../../components/restaurants/chart/StatCard';
import { Button } from '../../../../../components/ui/button';
import { ContactRound, MessageSquare, CheckCircle, XCircle, AlertCircle, Loader2, TrendingUp, Users2 } from 'lucide-react';
import axios from 'axios';
import { useAuth } from "../../../../../context/auth"
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import {
  AgentStatusProps,
  DashboardStats,
  MetricsChangesResponse,
  OrganizationAgent,
  RecentConversation,
  TopTopicsResponse,
} from '../../../../../types';
import { Section } from '../../../../../components/ui/section';
import { useMemo } from 'react';

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/dashboard/$organizationId/restaurant',
)({
  component: RouteComponent,
});

// Hook personalizado para obtener cambios en métricas
function useMetricsChanges(organizationId: string | undefined, agentId: string | undefined) {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  return useQuery<MetricsChangesResponse>({
    queryKey: ["metricsChanges", agentId],
    queryFn: async () => {
      if (!agentId) throw new Error("No hay agentId disponible");

      const response = await axios.get(`${URL}/agents/dashboard/metrics-changes/${agentId}`);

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

      const response = await axios.get(`${URL}/agents/dashboard/stats/${agentId}`);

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

      const response = await axios.get(`${URL}/agents/dashboard/topics/${agentId}`);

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

      const response = await axios.get(`${URL}/agents/dashboard/recent-conversations/${agentId}?limit=3`);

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
  const { t } = useTranslation();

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
      const response = await axios.get(`${URL}/agents/organization/info/${ORGANIZATION_ID}`);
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
        <div className="p-4 bg-blue-50 dark:bg-blue-800 dark:text-blue-200 dark:border-blue-500 rounded-md border border-blue-200">
          <div className="flex items-center">
            <Loader2 className="h-4 w-4 text-blue-500 dark:text-blue-200 mr-2 animate-spin" />
            <p className="text-sm font-medium text-blue-800 dark:text-blue-400">Cargando estado del agente...</p>
          </div>
          <p className="text-xs text-blue-700 dark:text-blue-400 mt-1">Verificando canales</p>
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
        <div className="p-4 bg-green-50 border-green-200 dark:bg-green-800 dark:text-green-200 dark:border-green-500 rounded-md border">
          <div className="flex items-center">
            <CheckCircle className="h-4 w-4 text-green-500 dark:text-green-200 mr-2" />
            <p className="text-sm font-medium text-green-800 dark:text-green-400">Agente IA activado</p>
          </div>
          <p className="text-xs text-green-700 dark:text-green-500 mt-1">En operacion</p>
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

  // Solución más simple - reemplaza tu código actual
  const translatedActivityData = useMemo(() => {
    // Datos por defecto que siempre funcionarán
    const defaultLabels = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    const defaultData = [0, 0, 0, 0, 0, 0, 0];

    // Si no hay datos del dashboard, usar los por defecto
    if (!dashboardStats?.activityData?.datasets?.[0]?.data) {
      return {
        labels: defaultLabels,
        datasets: [{
          label: 'Conversaciones',
          data: defaultData,
          borderColor: '#1E3A8A',
          backgroundColor: 'rgba(30, 58, 138, 0.1)',
          fill: true,
        }],
      };
    }

    // Si hay datos, usarlos pero mantener la estructura simple
    const originalData = dashboardStats.activityData.datasets[0].data;

    return {
      labels: defaultLabels,
      datasets: [{
        label: 'Conversaciones',
        data: originalData.length === 7 ? originalData : defaultData,
        borderColor: '#1E3A8A',
        backgroundColor: 'rgba(30, 58, 138, 0.1)',
        fill: true,
      }],
    };
  }, [dashboardStats]);

  const translatedActivityDataWithI18n = useMemo(() => {
    const dayTranslations = [
      t('chart.days.mon', 'Lun'),
      t('chart.days.tue', 'Mar'),
      t('chart.days.wed', 'Mié'),
      t('chart.days.thu', 'Jue'),
      t('chart.days.fri', 'Vie'),
      t('chart.days.sat', 'Sáb'),
      t('chart.days.sun', 'Dom')
    ];

    const defaultData = [0, 0, 0, 0, 0, 0, 0];
    const actualData = dashboardStats?.activityData?.datasets?.[0]?.data || defaultData;

    return {
      labels: dayTranslations,
      datasets: [{
        label: t("restaurant:metrics.conversations", "Conversaciones"),
        data: actualData.length === 7 ? actualData : defaultData,
        borderColor: '#1E3A8A',
        backgroundColor: 'rgba(30, 58, 138, 0.1)',
        fill: true,
      }],
    };
  }, [dashboardStats, t]);

  return (
    <Section>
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
          <div className="relative mb-12 p-4 md:p-6 rounded-3xl overflow-hidden">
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
                {t("restaurant:welcome.title", {
                  name: agentInfo && agentInfo.length > 0 ? agentInfo[0].nameOrganization : ""
                })}
              </h1>
              <p className="text-white/90 text-lg md:text-xl max-w-2xl">
                {t("restaurant:welcome.description")}
              </p>
            </div>
          </div>
        </div>

        {/* Tarjetas de estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <StatCard
            title={t("restaurant:metrics.conversations")}
            value={metricsChanges?.metrics.conversations.value || 0}
            icon={<MessageSquare size={24} />}
            change={metricsChanges?.metrics.conversations.change || { value: 0, isPositive: true }}
          />
          <StatCard
            title={t("restaurant:metrics.resolution_rate")}
            value={`${metricsChanges?.metrics.resolutionRate.value.toFixed(1) || 0}%`}
            icon={<TrendingUp size={24} />}
            change={metricsChanges?.metrics.resolutionRate.change || { value: 0, isPositive: true }}
          />
          <StatCard
            title={t("restaurant:metrics.contacts")}
            value={metricsChanges?.metrics.contacts.value || 0}
            icon={<Users2 size={24} />}
            change={metricsChanges?.metrics.contacts.change || { value: 0, isPositive: true }}
          />
        </div>

        {/* Gráfico de actividad y temas principales */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <ActivityChart
            title={t("restaurant:activity.title")}
            data={translatedActivityData}
            className="lg:col-span-2"
          />

          <div className="bg-white dark:bg-gray-800 dark:text-white rounded-card rounded-xl shadow-card p-6">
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
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 flex justify-center items-center">
                <Loader2 className="h-6 w-6 text-blue-500 mr-2 animate-spin" />
                <p className="text-gray-500">Cargando conversaciones recientes...</p>
              </div>
            ) : recentConversations && recentConversations.length > 0 ? (
              <div className="bg-white dark:bg-gray-800 dark:text-white rounded-card rounded-xl shadow-sm p-4">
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
                  onSelect={(id) => id}
                />
              </div>
            ) : (
              <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6 text-center">
                <p className="text-gray-500 darK:text-white">No hay conversaciones recientes</p>
              </div>
            )}
          </div>

          <div className="bg-white dark:bg-gray-800 dark:text-white rounded-card rounded-xl shadow-card p-6">
            <h3 className="text-lg font-semibold text-text-dark mb-4">Acciones rápidas</h3>
            <div className="space-y-3">
              <Button
                variant="outline"
                className="w-full justify-start dark:text-white"
                as="link"
                to="/restaurants/messages"
                icon={<MessageSquare size={18} />}
              >
                Ver todas las conversaciones
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start dark:text-white"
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
          </div>
        </div>
      </div>
    </Section>
  );
}