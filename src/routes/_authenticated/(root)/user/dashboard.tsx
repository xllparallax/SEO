// import { Select } from "../../../../components/ui/select";
import { motion } from "framer-motion";
// import { useState } from "react";
import { StatsCard } from "../../../../components/user/profile/stats-card";
import { authClient } from "../../../../../lib/auth-client";
import { ServiceCard } from "../../../../components/user/profile/service-card";
import { createFileRoute } from "@tanstack/react-router";
import { UserActivityChart } from "../../../../components/user/profile/activity-chart";
import { Activity, Clock, Star, Zap } from "lucide-react";

export const Route = createFileRoute("/_authenticated/(root)/user/dashboard")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data } = authClient.useSession();

  //   const [select, setSelect] = useState<"week" | "month" | "year">("week");

  const userServices = [
    {
      id: 1,
      name: "Análisis de Texto",
      description: "Analiza textos para extraer información y sentimiento",
      color: "from-purple-500 to-fuchsia-700",
      usagePercent: 75,
    },
    {
      id: 2,
      name: "Generación de Imágenes",
      description: "Crea imágenes a partir de descripciones de texto",
      color: "from-indigo-500 to-blue-700",
      usagePercent: 32,
    },
    {
      id: 3,
      name: "Chat Asistente",
      description: "Interactúa con un asistente de IA para resolver dudas",
      color: "from-green-500 to-emerald-600",
      usagePercent: 54,
    },
    {
      id: 4,
      name: "Traducción",
      description: "Traduce textos entre múltiples idiomas",
      color: "from-indigo-500 to-blue-600",
      usagePercent: 18,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div
      className="w-full h-full overflow-y-auto"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="h-full w-full flex flex-col gap-8 items-start justify-start p-10">
        <div className="flex flex-col items-start justify-between space-y-2 md:flex-row md:items-center md:space-y-0">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-gray-700">
              Hola, {data?.user?.name} 🤚
            </h1>
            <p className="text-xs text-neutral-500">
              Explora un resumen detallado de tu actividad reciente y los
              servicios que utilizas.
            </p>
          </div>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Tokens Usados"
              value="87,432"
              change="+12.3%"
              trend="up"
              icon={<Zap size={16} className="text-orange-500" />}
              bgColor="bg-orange-100"
              description="este mes"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <StatsCard
              title="Tiempo Activo"
              value="14.8h"
              change="+5.4%"
              trend="up"
              icon={<Clock size={16} className="text-blue-500" />}
              bgColor="bg-blue-100"
              description="esta semana"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <StatsCard
              title="Servicios Utilizados"
              value="6"
              change="+2"
              trend="up"
              icon={<Activity size={16} className="text-purple-500" />}
              bgColor="bg-purple-100"
              description="nuevos servicios"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <StatsCard
              title="Servicio más usado"
              value="3"
              icon={<Star size={16} className="text-yellow-500" />}
              bgColor="bg-yellow-100"
              description="servicios guardados"
            />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-lg w-full h-auto p-4"
        >
          <div className="flex flex-col justify-between space-y-2 sm:flex-row sm:items-center sm:space-y-0">
            <div className="flex flex-col gap-1">
              <h2 className="text-md font-semibold text-gray-600">
                Tu Actividad
              </h2>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Uso de servicios en los últimos 7 días
              </p>
            </div>
            {/* <div className="flex items-center space-x-2">
              <Select
                options={[
                  { value: "week", label: "Última semana" },
                  { value: "month", label: "Último mes" },
                  { value: "year", label: "Último año" },
                ]}
                value={select}
                onChange={(value: string) => {
                  setSelect(value as "week" | "month" | "year");
                }}
                placeholder="Seleccione la sub-subcategoría"
                className="w-44 p-1.5 bg-gray-100"
              />
            </div> */}
          </div>

          <div className="h-72">
            <UserActivityChart />
          </div>
        </motion.div>

        <div className="w-full">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-md font-semibold text-gray-600">
              Tus Servicios
            </h2>
            {/* <button className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
              Ver todos
            </button> */}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {userServices.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <ServiceCard service={service} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
