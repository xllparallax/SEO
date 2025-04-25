import { Search } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { useState } from "react";
import { InputSearch } from "../../../../components/ui/input-search";
import { userQueryOptions } from "../../../../../lib/api";
import { motion, AnimatePresence } from "framer-motion";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_authenticated/(root)/super_admin/automatizations"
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
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");

  return (
    <div
      className="w-full h-full overflow-y-auto bg-gray-50"
      style={{ scrollbarWidth: "none" }}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="h-full w-full flex flex-col gap-8 items-start justify-start p-10"
      >
        <div className="w-full flex flex-col items-start justify-between space-y-2 md:flex-row md:items-center md:space-y-0">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-gray-700">
              Automatizaciones
            </h1>
            <p className="text-xs text-neutral-500">
              Gestiona y automatiza procesos para optimizar la eficiencia de tu
              organización.
            </p>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white w-full rounded-lg overflow-hidden"
        >
          <div className="p-6 flex flex-col sm:flex-row justify-between gap-4">
            <motion.div
              initial={{ opacity: 0, width: "90%" }}
              animate={{ opacity: 1, width: "100%" }}
              transition={{ duration: 0.5 }}
              className="relative flex-1 max-w-md"
            >
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-neutral-400" />
              </div>
              <InputSearch
                searchQuery={searchTerm}
                placeholder="Buscar automatizaciones..."
                className="block w-full pl-9 pr-3 py-2 border-gray-200 focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 rounded-md"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              <motion.select
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="py-2 px-3 text-xs border border-gray-200 rounded-md focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="All">Todos los estados</option>
                <option value="Active">Activo</option>
                <option value="Inactive">Inactivo</option>
                <option value="Pending">Pendiente</option>
              </motion.select>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
