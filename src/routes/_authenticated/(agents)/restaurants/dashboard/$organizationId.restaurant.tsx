import { createFileRoute, useParams } from '@tanstack/react-router'
import ConversationList from '../../../../../components/restaurants/ConversationList';
import ActivityChart from '../../../../../components/chart/ActivityChart';
import StatCard from '../../../../../components/chart/StatCard';
import { Button } from '../../../../../components/ui/button';
import { conversations, metrics } from '../../../../../data/mockData';
import { Calendar, MessageSquare, Star, TrendingUp } from 'lucide-react';

export const Route = createFileRoute(
  '/_authenticated/(agents)/restaurants/dashboard/$organizationId/restaurant',
)({
  component: RouteComponent,
})

function RouteComponent() {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  const { organizationId } = useParams({
    from: '/_authenticated/(agents)/restaurants/dashboard/$organizationId/restaurant',
  })

  const activityData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Conversations',
        data: [25, 32, 18, 36, 29, 24, 33],
        borderColor: '#1E3A8A',
        backgroundColor: 'rgba(30, 58, 138, 0.1)',
        fill: true,
      },
    ],
  };

  const restaurantId = '1'; // Assuming we're viewing La Trattoria
  const restaurantMetrics = metrics[restaurantId]?.[0] || {
    conversations: 0,
    resolutionRate: 0,
    reservations: 0,
    satisfaction: 0,
  };

  const restaurantConversations = conversations.filter(
    (conv) => conv.restaurantId === restaurantId
  );

  return (
    <div className="p-6 flex-1 flex flex-col h-full overflow-y-auto gap-4">

      {/* Banner  */}
      <div className='flex flex-col'>
        <div className="relative mb-12 p-4 md:p-6 rounded-3xl overflow-hidden -z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/90 to-purple-600/90 animate-gradient"></div>
          <div className="absolute inset-0">
            <svg
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              viewBox="0 0 1280 720"
            >
              <g
                className="wave"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              >
                <path d="M0,160 C320,300,420,300,740,160 C1060,20,1120,20,1280,160 V720 H0 V160 Z" />
              </g>
              <g
                className="wave"
                fill="none"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="2"
              >
                <path d="M0,220 C320,360,420,360,740,220 C1060,80,1120,80,1280,220 V720 H0 V220 Z" />
              </g>
              <g
                className="wave"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="2"
              >
                <path d="M0,280 C320,420,420,420,740,280 C1060,140,1120,140,1280,280 V720 H0 V280 Z" />
              </g>
            </svg>
          </div>
          <div className="relative z-10">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
              ¡Bienvenido! 👋
            </h1>
            <p className="text-white/90 text-lg md:text-xl max-w-2xl">
              Descripción general de la actividad del agente de IA de su restaurante
            </p>
          </div>
        </div>
      </div>

      {/* Activity Chart */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Today's Conversations"
          value={restaurantMetrics.conversations}
          icon={<MessageSquare size={24} />}
          change={{ value: 8.2, isPositive: true }}
        />
        <StatCard
          title="Resolution Rate"
          value={`${(restaurantMetrics.resolutionRate * 100).toFixed(1)}%`}
          icon={<TrendingUp size={24} />}
          change={{ value: 2.3, isPositive: true }}
        />
        <StatCard
          title="Today's Reservations"
          value={restaurantMetrics.reservations}
          icon={<Calendar size={24} />}
          change={{ value: 15.4, isPositive: true }}
        />
        <StatCard
          title="Customer Satisfaction"
          value={restaurantMetrics.satisfaction.toFixed(1)}
          icon={<Star size={24} />}
          change={{ value: 0.2, isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <ActivityChart
          title="Conversation Activity"
          data={activityData}
          className="lg:col-span-2"
        />

        <div className="bg-white rounded-card shadow-card p-6">
          <h3 className="text-lg font-semibold text-text-dark mb-4">Top Topics</h3>
          <div className="space-y-4">
            {restaurantMetrics.topTopics?.map((topic, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-text-dark">{topic.topic}</span>
                  <span className="text-sm text-text-light">{topic.count}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5">
                  <div
                    className="bg-primary h-1.5 rounded-full"
                    style={{
                      width: `${(topic.count / Math.max(...restaurantMetrics.topTopics.map(t => t.count)) * 100).toFixed(0)}%`,
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ConversationList
            conversations={restaurantConversations}
            onSelect={(id) => console.log('Selected conversation:', id)}
          />
        </div>

        <div className="bg-white rounded-card shadow-card p-6">
          <h3 className="text-lg font-semibold text-text-dark mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start" icon={<Calendar size={18} />}>
              View Reservations
            </Button>
            <Button variant="outline" className="w-full justify-start" icon={<MessageSquare size={18} />}>
              View All Conversations
            </Button>
            <Button variant="outline" className="w-full justify-start" icon={<Star size={18} />}>
              View Customer Feedback
            </Button>
          </div>

          <h3 className="text-lg font-semibold text-text-dark mt-6 mb-4">Agent Status</h3>
          <div className="p-4 bg-green-50 rounded-md border border-green-200">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
              <p className="text-sm font-medium text-green-800">AI Agent is active</p>
            </div>
            <p className="text-xs text-green-700 mt-1">All channels are operational</p>
          </div>
        </div>
      </div>

    </div>
  )
}
