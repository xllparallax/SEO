/* eslint-disable @typescript-eslint/ban-ts-comment */
// import { InputSearch } from "../../../../components/ui/input-search";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Search, MoreHorizontal } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "../../../../http";
import { Fragment } from "react/jsx-runtime";
import { InviteUser } from "./-components/invite-user";
import { Avatar } from "../../../../components/ui/avatar";
import { useAuth } from "../../../../context/auth";
import { Can } from "../../../../components/can";

interface User {
  id: string;
  name: string;
  email: string;
  image: string | null;
  createdAt: string;
}

export const Route = createFileRoute("/_authenticated/(root)/admin/users/")({
  component: RouteComponent,
});

function SuperAdmin() {
  const { data: users, isLoading } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const users = await apiClient.get<{ data: User[] }>("/users");
      return users.data.data;
    },
  });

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

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <div className="flex flex-col gap-8 items-start justify-start p-10">
      <div className="w-full flex flex-col items-start justify-between space-y-2 md:flex-row md:items-center md:space-y-0">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-gray-700">
            Gestión de Usuarios
          </h1>
          <p className="text-xs text-neutral-500">
            Administra y gestiona los usuarios de la plataforma de manera
            eficiente.
          </p>
        </div>
        <InviteUser />
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      ></motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white w-full rounded-lg"
      >
        <div>
          <table className="w-full whitespace-nowrap">
            <thead className="bg-gray-50 text-left text-xs text-neutral-500">
              <tr>
                <th className="px-6 py-4 transition-colors hover:bg-gray-100">
                  <div className="flex items-center gap-1">
                    <span>Usuario</span>
                  </div>
                </th>
                <th className="flex justify-end px-6 py-4 transition-colors hover:bg-gray-100">
                  <div className="flex items-center gap-1">
                    <span>Acciones</span>
                  </div>
                </th>
              </tr>
            </thead>

            <AnimatePresence>
              {!isLoading && (
                <motion.tbody
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="divide-y divide-gray-200"
                >
                  {users?.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      custom={index}
                      variants={itemVariants}
                      whileHover={{
                        backgroundColor: "rgba(249, 250, 251, 1)",
                        transition: { duration: 0.1 },
                      }}
                      className="transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 10,
                            }}
                            className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border border-gray-200 bg-gray-100"
                          >
                            <Avatar image={user.image} />
                          </motion.div>
                          <div className="ml-4">
                            <p className="text-sm font-medium text-gray-700">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end">
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Link
                              to="/admin/users/$userId"
                              className="mr-2 rounded-md px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors"
                              params={{ userId: user.id }}
                            >
                              Ver
                            </Link>
                          </motion.div>
                          <div className="relative group">
                            <motion.button
                              whileHover={{
                                scale: 1.1,
                                backgroundColor: "rgba(243, 244, 246, 1)",
                              }}
                              whileTap={{ scale: 0.95 }}
                              className="rounded-md p-1 text-gray-500 transition-colors"
                            >
                              <MoreHorizontal size={16} />
                            </motion.button>
                            <motion.div
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 0, y: -10, scale: 0.95 }}
                              whileHover={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ duration: 0.2 }}
                              className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg hidden group-hover:block z-10 border border-gray-200"
                            >
                              <div className="py-1 rounded-md overflow-hidden">
                                <Link
                                  to="/admin/users"
                                  // to="/admin/users/$userId"
                                  // params={{ userId: user.id }}
                                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                  Editar
                                </Link>
                                <button className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                                  Eliminar
                                </button>
                              </div>
                            </motion.div>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </motion.tbody>
              )}
            </AnimatePresence>
          </table>

          <AnimatePresence>
            {users?.length === 0 && !isLoading && (
              <motion.div
                variants={fadeInVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="px-6 py-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400"
                >
                  <Search className="h-6 w-6" />
                </motion.div>
                <motion.h3
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="mt-3 text-sm font-semibold text-gray-900"
                >
                  No se encontraron usuarios
                </motion.h3>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="mt-1 text-sm text-gray-500"
                >
                  Intenta ajustar tu búsqueda o filtros para encontrar lo que
                  estás buscando.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {isLoading && (
            <div className="px-6 py-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse flex py-4">
                  <div className="h-10 w-10 bg-gray-200 rounded-full mr-4"></div>
                  <div className="flex-1 space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                    </div>
                  </div>
                  <div className="w-24 h-6 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function Admin() {
  const { data } = useAuth();

  const { data: users, isLoading } = useQuery({
    queryKey: ["users", data?.session?.activeOrganizationId],
    queryFn: async () => {
      const users = await apiClient.get<{ data: User[] }>(
        `/users?organizationId=${data?.session?.activeOrganizationId}`
      );

      return users.data.data;
    },
  });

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

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <div className="flex flex-col gap-8 items-start justify-start p-10">
      <div className="w-full flex flex-col items-start justify-between space-y-2 md:flex-row md:items-center md:space-y-0">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-gray-700">
            Gestión de Usuarios
          </h1>
          <p className="text-xs text-neutral-500">
            Administra y gestiona los usuarios de la plataforma de manera
            eficiente.
          </p>
        </div>
        <InviteUser />
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      ></motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-white w-full rounded-lg"
      >
        <div>
          <table className="w-full whitespace-nowrap">
            <thead className="bg-gray-50 text-left text-xs text-neutral-500">
              <tr>
                <th className="px-6 py-4 transition-colors hover:bg-gray-100">
                  <div className="flex items-center gap-1">
                    <span>Usuario</span>
                  </div>
                </th>
                <th className="flex justify-end px-6 py-4 transition-colors hover:bg-gray-100">
                  <div className="flex items-center gap-1">
                    <span>Acciones</span>
                  </div>
                </th>
              </tr>
            </thead>

            <AnimatePresence>
              {!isLoading && (
                <motion.tbody
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="divide-y divide-gray-200"
                >
                  {users?.map((user, index) => (
                    <motion.tr
                      key={user.id}
                      custom={index}
                      variants={itemVariants}
                      whileHover={{
                        backgroundColor: "rgba(249, 250, 251, 1)",
                        transition: { duration: 0.1 },
                      }}
                      className="transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 10,
                            }}
                            className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-full border border-gray-200 bg-gray-100"
                          >
                            <Avatar image={user.image} />
                          </motion.div>
                          <div className="ml-4">
                            <p className="text-sm font-medium text-gray-700">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end">
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Link
                              to="/admin/users"
                              // to="/admin/users/$userId"
                              className="mr-2 rounded-md px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors"
                              // params={{ userId: user.id }}
                            >
                              Ver
                            </Link>
                          </motion.div>
                          <div className="relative group">
                            <motion.button
                              whileHover={{
                                scale: 1.1,
                                backgroundColor: "rgba(243, 244, 246, 1)",
                              }}
                              whileTap={{ scale: 0.95 }}
                              className="rounded-md p-1 text-gray-500 transition-colors"
                            >
                              <MoreHorizontal size={16} />
                            </motion.button>
                            <motion.div
                              initial={{ opacity: 0, y: -10, scale: 0.95 }}
                              animate={{ opacity: 0, y: -10, scale: 0.95 }}
                              whileHover={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ duration: 0.2 }}
                              className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg hidden group-hover:block z-10 border border-gray-200"
                            >
                              <div className="py-1 rounded-md overflow-hidden">
                                <Link
                                  to="/admin/users"
                                  // to="/admin/users/$userId"
                                  // params={{ userId: user.id }}
                                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                >
                                  Editar
                                </Link>
                                <button className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors">
                                  Eliminar
                                </button>
                              </div>
                            </motion.div>
                          </div>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </motion.tbody>
              )}
            </AnimatePresence>
          </table>

          <AnimatePresence>
            {users?.length === 0 && !isLoading && (
              <motion.div
                variants={fadeInVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="px-6 py-12 text-center"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-400"
                >
                  <Search className="h-6 w-6" />
                </motion.div>
                <motion.h3
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="mt-3 text-sm font-semibold text-gray-900"
                >
                  No se encontraron usuarios
                </motion.h3>
                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="mt-1 text-sm text-gray-500"
                >
                  Intenta ajustar tu búsqueda o filtros para encontrar lo que
                  estás buscando.
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>

          {isLoading && (
            <div className="px-6 py-8">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="animate-pulse flex py-4">
                  <div className="h-10 w-10 bg-gray-200 rounded-full mr-4"></div>
                  <div className="flex-1 space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-1/4"></div>
                    <div className="space-y-2">
                      <div className="h-3 bg-gray-200 rounded w-1/3"></div>
                    </div>
                  </div>
                  <div className="w-24 h-6 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function RouteComponent() {
  return (
    <Fragment>
      <Can role="super_admin">
        <SuperAdmin />
      </Can>
      <Can role="admin">
        <Admin />
      </Can>
    </Fragment>
  );
}
