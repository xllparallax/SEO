import { motion } from "framer-motion";
import { redirect } from "@tanstack/react-router";
import { StatsCard } from "../../../../components/user/profile/stats-card";
import { createFileRoute } from "@tanstack/react-router";
import { userQueryOptions } from "../../../../../lib/api";
import { OrganizationsChart } from "../../../../components/super_admin/organizations-chart";
import { RecentOrganizations } from "../../../../components/super_admin/recent-organizations";
import { Activity, ArrowUpRight, Building2, Users } from "lucide-react";

export const Route = createFileRoute(
  "/_authenticated/(root)/super_admin/dashboard"
)({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;
    try {
      const data = await queryClient.fetchQuery(userQueryOptions);
      if (!data) {
        throw new Error("User not found");
      }

      if (data.user.role !== "super_admin") {
        throw redirect({ to: "/" });
      }
    } catch (error) {
      console.log({ error });
      throw redirect({ to: "/login" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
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
              Panel de Control
            </h1>
            <p className="text-xs text-neutral-500">
              Bienvenido al panel de control del super administrador. Aquí
              puedes visualizar estadísticas clave y gestionar las
              organizaciones y usuarios de la plataforma.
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
              title="Total Organizaciones"
              value="12"
              change="+8.1%"
              trend="up"
              icon={<Building2 size={16} className="text-orange-500" />}
              bgColor="bg-orange-100"
              description="vs mes anterior"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <StatsCard
              title="Usuarios Activos"
              value="3,287"
              change="+12.4%"
              trend="up"
              icon={<Users size={16} className="text-blue-500" />}
              bgColor="bg-blue-100"
              description="vs mes anterior"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <StatsCard
              title="Tasa de Conversión"
              value="42.8%"
              change="-3.2%"
              trend="down"
              icon={<ArrowUpRight size={16} className="text-green-500" />}
              bgColor="bg-green-100"
              description="vs mes anterior"
            />
          </motion.div>

          <motion.div variants={itemVariants}>
            <StatsCard
              title="Uso Promedio"
              value="8.7M"
              change="+18.2%"
              trend="up"
              icon={<Activity size={16} className="text-pink-500" />}
              bgColor="bg-pink-100"
              description="tokens/día"
            />
          </motion.div>
        </motion.div>

        <div className="w-full grid grid-cols-1 gap-6 xl:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-lg h-auto p-4 xl:col-span-2"
          >
            <div className="mb-6 flex flex-col justify-between space-y-2 sm:flex-row sm:items-center sm:space-y-0">
              <div className="flex flex-col gap-1">
                <h2 className="text-md font-semibold text-gray-600">
                  Crecimiento de Organizaciones
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Organizaciones registradas en los últimos 6 meses
                </p>
              </div>
              {/* <div className="flex items-center space-x-2">
                <select className="input w-full text-sm sm:w-auto">
                  <option>Últimos 6 meses</option>
                  <option>Último año</option>
                  <option>Todo el tiempo</option>
                </select>
              </div> */}
            </div>

            <div className="h-72">
              <OrganizationsChart />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-lg h-auto p-4 "
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-md font-semibold text-gray-600">
                Servicios Más Utilizados
              </h2>
              {/* <button className="text-sm font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300">
                Ver todos
              </button> */}
            </div>
            {/* <TopServices /> */}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col gap-8 w-full"
        >
          <h2 className="text-md font-semibold text-gray-600">
            Organizaciones Recientes
          </h2>
          <div className="bg-white rounded-lg w-full h-auto p-4">
            <RecentOrganizations />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
