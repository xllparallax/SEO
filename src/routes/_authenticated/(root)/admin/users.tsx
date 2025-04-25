/* eslint-disable @typescript-eslint/ban-ts-comment */
import { StatsCard } from "../../../../components/user/profile/stats-card";
import { InputSearch } from "../../../../components/ui/input-search";
import { useState, useEffect } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  Check,
  Clock,
  Users,
  Search,
  Shield,
  UserCog,
  MoreHorizontal,
} from "lucide-react";
import { ModalInviteUser } from "../../../../components/admin/modal-invite-user";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "active" | "inactive" | "invited";
  avatar: string;
  lastActive: string;
  createdAt: string;
  department: string;
}

export const Route = createFileRoute("/_authenticated/(root)/admin/users")({
  // beforeLoad: async ({ context }) => {
  //   const queryClient = context.queryClient;
  //   try {
  //     const data = await queryClient.fetchQuery(userQueryOptions);
  //     if (!data) {
  //       throw new Error("User not found");
  //     }

  //     if (data.user.role !== "admin") {
  //       throw redirect({ to: "/" });
  //     }
  //   } catch (error) {
  //     console.log({ error });
  //     throw redirect({ to: "/login" });
  //   }
  // },
  component: RouteComponent,
});

function RouteComponent() {
  const [users] = useState<User[]>([
    {
      id: "1",
      name: "John Doe",
      email: "john@techsolutions.com",
      role: "admin",
      status: "active",
      avatar:
        "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=256",
      lastActive: "10 minutes ago",
      createdAt: "2023-01-15",
      department: "Engineering",
    },
    {
      id: "2",
      name: "Jane Smith",
      email: "jane@techsolutions.com",
      role: "user",
      status: "active",
      avatar:
        "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=256",
      lastActive: "1 hour ago",
      createdAt: "2023-02-18",
      department: "Marketing",
    },
    {
      id: "3",
      name: "Alex Johnson",
      email: "alex@techsolutions.com",
      role: "user",
      status: "invited",
      avatar:
        "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=256",
      lastActive: "Never",
      createdAt: "2023-05-02",
      department: "Sales",
    },
    {
      id: "4",
      name: "Sarah Williams",
      email: "sarah@techsolutions.com",
      role: "viewer",
      status: "inactive",
      avatar:
        "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=256",
      lastActive: "2 weeks ago",
      createdAt: "2023-03-22",
      department: "Finance",
    },
    {
      id: "5",
      name: "Michael Brown",
      email: "michael@techsolutions.com",
      role: "user",
      status: "active",
      avatar:
        "https://images.pexels.com/photos/1300402/pexels-photo-1300402.jpeg?auto=compress&cs=tinysrgb&w=256",
      lastActive: "3 days ago",
      createdAt: "2023-04-10",
      department: "Product",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<string>("All");
  const [selectedRole, setSelectedRole] = useState<string>("All");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" || user.status === selectedStatus.toLowerCase();

    const matchesRole =
      selectedRole === "All" || user.role === selectedRole.toLowerCase();

    return matchesSearch && matchesStatus && matchesRole;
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return (
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-600"
          >
            <Check size={12} className="mr-1" />
            Activo
          </motion.span>
        );
      case "inactive":
        return (
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-600"
          >
            <X size={12} className="mr-1" />
            Inactivo
          </motion.span>
        );
      case "invited":
        return (
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-50 text-yellow-600"
          >
            <Clock size={12} className="mr-1" />
            Invitado
          </motion.span>
        );
      default:
        return null;
    }
  };

  const getRoleBadge = (role: string) => {
    switch (role) {
      case "admin":
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-purple-50 text-purple-600">
            <Shield size={12} className="mr-1" />
            Admin
          </span>
        );
      case "user":
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600">
            <Users size={12} className="mr-1" />
            Usuario
          </span>
        );
      case "viewer":
        return (
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-600">
            <UserCog size={12} className="mr-1" />
            Visor
          </span>
        );
      default:
        return null;
    }
  };

  // const formatDate = (dateString: string) => {
  //   const date = new Date(dateString);
  //   return new Intl.DateTimeFormat("es", {
  //     day: "2-digit",
  //     month: "short",
  //     year: "numeric",
  //   }).format(date);
  // };

  return (
    <div
      className="w-full h-full overflow-y-auto"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="h-full w-full flex flex-col gap-8 items-start justify-start p-10">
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
          <ModalInviteUser />
        </div>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Total Usuarios"
              value={users.length.toString()}
              change="+12.5%"
              trend="up"
              icon={<Users size={16} className="text-blue-500" />}
              bgColor="bg-blue-100"
              description="vs mes anterior"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Usuarios Activos"
              value={users
                .filter((user) => user.status === "active")
                .length.toString()}
              change="+8.1%"
              trend="up"
              icon={<Check size={16} className="text-green-500" />}
              bgColor="bg-green-100"
              description="vs mes anterior"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Usuarios Nuevos"
              value="15"
              change="+22.5%"
              trend="up"
              icon={<UserCog size={16} className="text-indigo-500" />}
              bgColor="bg-indigo-100"
              description="vs mes anterior"
            />
          </motion.div>
          <motion.div variants={itemVariants}>
            <StatsCard
              title="Administradores"
              value={users
                .filter((user) => user.role === "admin")
                .length.toString()}
              change="0%"
              icon={<Shield size={16} className="text-purple-500" />}
              bgColor="bg-purple-100"
              description="vs mes anterior"
            />
          </motion.div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-white w-full rounded-lg overflow-hidden"
        >
          <div className="p-6 flex flex-col sm:flex-row justify-between gap-4 border-b border-gray-100">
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
                placeholder="Buscar usuarios por nombre o email..."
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

              <motion.select
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="py-2 px-3 text-xs border border-gray-200 rounded-md focus:border-indigo-500 focus:ring focus:ring-indigo-200 focus:ring-opacity-50"
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
              >
                <option value="All">Todos los roles</option>
                <option value="Admin">Admin</option>
                <option value="User">Usuario</option>
                <option value="Viewer">Visor</option>
              </motion.select>
            </motion.div>
          </div>

          <div className="overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            <table className="w-full whitespace-nowrap">
              <thead className="bg-gray-50 text-left text-xs text-neutral-500">
                <tr>
                  <th className="px-6 py-4 transition-colors hover:bg-gray-100">
                    <div className="flex items-center gap-1">
                      <span>Usuario</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 transition-colors hover:bg-gray-100">
                    <div className="flex items-center gap-1">
                      <span>Rol</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 transition-colors hover:bg-gray-100">
                    <div className="flex items-center gap-1">
                      <span>Estado</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 transition-colors hover:bg-gray-100">
                    <div className="flex items-center gap-1">
                      <span>Departamento</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 transition-colors hover:bg-gray-100">
                    <div className="flex items-center gap-1">
                      <span>Última actividad</span>
                    </div>
                  </th>
                  <th className="px-6 py-4 text-right">Acciones</th>
                </tr>
              </thead>

              <AnimatePresence>
                {isLoaded && (
                  <motion.tbody
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="divide-y divide-gray-200"
                  >
                    {filteredUsers.map((user, index) => (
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
                              <img
                                src={user.avatar}
                                alt={user.name}
                                className="h-full w-full object-cover object-center"
                              />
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
                        <td className="px-6 py-4">{getRoleBadge(user.role)}</td>
                        <td className="px-6 py-4">
                          {getStatusBadge(user.status)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.5,
                              delay: index * 0.05 + 0.2,
                            }}
                          >
                            {user.department}
                          </motion.span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.5,
                              delay: index * 0.05 + 0.3,
                            }}
                          >
                            {user.lastActive}
                          </motion.span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end">
                            <motion.div
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Link
                                //@ts-ignore
                                to={`/admin/users/${user.id}`}
                                className="mr-2 rounded-md px-3 py-1.5 text-xs bg-gray-50 border border-gray-200 text-gray-700 hover:bg-gray-100 transition-colors"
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
                                    //@ts-ignore
                                    to={`/admin/users/${user.id}/edit`}
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                  >
                                    Editar
                                  </Link>
                                  <button
                                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    onClick={() =>
                                      console.log(`Cambiar estado ${user.id}`)
                                    }
                                  >
                                    {user.status === "active"
                                      ? "Desactivar"
                                      : "Activar"}
                                  </button>
                                  <button
                                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                    onClick={() =>
                                      console.log(`Eliminar ${user.id}`)
                                    }
                                  >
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
              {filteredUsers.length === 0 && isLoaded && (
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

            {!isLoaded && (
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
    </div>
  );
}
