import { createFileRoute } from "@tanstack/react-router";
import StatCard from "../../../../../components/chart/StatCard";
import { LuMessageSquare, LuStore, LuTrendingUp, LuUser } from "react-icons/lu";
import ActivityChart from "../../../../../components/chart/ActivityChart";
import { Card } from "../../../../../components/collections";
import {
  CardContent,
  CardHeader,
  CardTitle,
} from "../../../../../components/ui/card";

export const Route = createFileRoute(
  "/_authenticated/(agents)/restaurants/dashboard/"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const activityData = {
    labels: ["Lun", "Mar", "Mie", "Jue", "Vie", "Sab", "Dom"],
    datasets: [
      {
        label: "Conversaciones",
        data: [65, 78, 52, 91, 83, 56, 89],
        borderColor: "#1E3A8A",
        backgroundColor: "rgba(30, 58, 138, 0.1)",
        fill: true,
      },
      {
        label: "Reservaciones",
        data: [28, 35, 19, 43, 37, 25, 41],
        borderColor: "#7E22CE",
        backgroundColor: "rgba(126, 34, 206, 0.1)",
        fill: true,
      },
    ],
  };

  return (
    <div className="p-6 flex-1 flex flex-col h-full overflow-y-auto gap-4">
      <div className="mb-6 flex flex-col items-center sm:flex-col sm:items-start">
        <h1 className="text-2xl font-semibold text-black">Dashboard</h1>
        <p className="text-gray-500 text-center">
          Descripción general de todas las actividades del restaurante
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard
          title="Total de restaurantes"
          value={0}
          // value={restaurants.length}
          icon={<LuStore size={24} />}
          change={{ value: 12.5, isPositive: true }}
        />
        <StatCard
          title="Interacciones totales"
          value="4,523"
          icon={<LuMessageSquare size={24} />}
          change={{ value: 8.2, isPositive: true }}
        />
        <StatCard
          title="Usuarios activos"
          value="1,254"
          icon={<LuUser size={24} />}
          change={{ value: 5.1, isPositive: true }}
        />
        <StatCard
          title="Prom. Tasa de resolución"
          value="85.7%"
          icon={<LuTrendingUp size={24} />}
          change={{ value: 2.3, isPositive: true }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <ActivityChart
          title="Descripción general de actividades"
          data={activityData}
          className="lg:col-span-2"
        />

        <Card>
          <CardHeader>
            <CardTitle>Top Restaurantes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              restaurantes
              {/* {restaurants.slice(0, 5).map((restaurant) => (
                <div key={restaurant.id} className="flex items-center">
                  {restaurant.logo ? (
                    <img
                      src={restaurant.logo}
                      alt={restaurant.name}
                      className="w-10 h-10 rounded-md object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-md bg-[#211C84] flex items-center justify-center text-primary font-bold">
                      {restaurant.name.charAt(0)}
                    </div>
                  )}
                  <div className="ml-3 flex-1">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium text-text-dark">
                        {restaurant.name}
                      </p>
                      <p className="text-sm font-medium text-text-dark">
                        {restaurant.totalInteractions.toLocaleString()}
                      </p>
                    </div>
                    <div className="mt-1 w-full bg-gray-200 rounded-full h-1.5">
                      <div
                        className="bg-[#211C84] h-1.5 rounded-full"
                        style={{
                          width: `${(restaurant.resolutionRate * 100).toFixed(0)}%`,
                        }}
                      ></div>
                    </div>
                    <div className="flex justify-between mt-1">
                      <p className="text-xs text-text-light">Resolution Rate</p>
                      <p className="text-xs font-medium text-text-dark">
                        {(restaurant.resolutionRate * 100).toFixed(1)}%
                      </p>
                    </div>
                  </div>
                </div>
              ))} */}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Alertas recientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-3 bg-red-50 border-l-4 border-red-500 rounded-md">
                <p className="text-sm font-medium text-red-800">
                  Alerta de volumen alto: La Trattoria
                </p>
                <p className="text-xs text-red-700 mt-1">
                  Detectado un aumento inusual en el volumen de las
                  conversaciones
                </p>
              </div>
              <div className="p-3 bg-yellow-50 border-l-4 border-yellow-500 rounded-md">
                <p className="text-sm font-medium text-yellow-800">
                  Baja tasa de resolución: Burger House
                </p>
                <p className="text-xs text-yellow-700 mt-1">
                  La tasa de resolución cayó por debajo del umbral del 70 %
                </p>
              </div>
              <div className="p-3 bg-blue-50 border-l-4 border-blue-500 rounded-md">
                <p className="text-sm font-medium text-blue-800">
                  Se incorpora nuevo restaurante: Taco Loco
                </p>
                <p className="text-xs text-blue-700 mt-1">
                  Configuración completada, pendiente configuración final
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estado del sistema</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <p className="text-sm text-text-dark">
                    Servicio del agente IA
                  </p>
                </div>
                <p className="text-sm text-green-600 font-medium">
                  Operacional
                </p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <p className="text-sm text-text-dark">N8N Workflow Engine</p>
                </div>
                <p className="text-sm text-green-600 font-medium">
                  Operacional
                </p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <p className="text-sm text-text-dark">
                    Integración de Apparta
                  </p>
                </div>
                <p className="text-sm text-green-600 font-medium">
                  Operacional
                </p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-yellow-500 mr-2"></div>
                  <p className="text-sm text-text-dark">WhatsApp Channel</p>
                </div>
                <p className="text-sm text-yellow-600 font-medium">
                  Rendimiento degradado
                </p>
              </div>
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div>
                  <p className="text-sm text-text-dark">Facebook Channel</p>
                </div>
                <p className="text-sm text-green-600 font-medium">
                  Operacional
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
