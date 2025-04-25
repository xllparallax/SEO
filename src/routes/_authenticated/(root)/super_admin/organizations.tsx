/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Link } from "@tanstack/react-router";
import { Button } from "../../../../components/ui/button";
import { useState, useEffect } from "react";
import { InputSearch } from "../../../../components/ui/input-search";
import { userQueryOptions } from "../../../../../lib/api";
import { createFileRoute, redirect } from "@tanstack/react-router";
import {
  Check,
  Clock,
  MoreHorizontal,
  Plus,
  Search,
  X,
  ArrowUpDown,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Route = createFileRoute(
  "/_authenticated/(root)/super_admin/organizations"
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

interface Organization {
  id: string;
  name: string;
  logo: string;
  industry: string;
  status: "Active" | "Inactive" | "Pending";
  users: number;
  services: number;
  createdAt: string;
}

function RouteComponent() {
  const [sortField, setSortField] = useState("name");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortDirection, setSortDirection] = useState("asc");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedIndustry, setSelectedIndustry] = useState("All");
  const [isLoaded, setIsLoaded] = useState(false);

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  const [organizations] = useState<Organization[]>([
    {
      id: "1",
      name: "Tech Solutions",
      logo: "https://images.pexels.com/photos/2599244/pexels-photo-2599244.jpeg?auto=compress&cs=tinysrgb&w=256",
      industry: "Technology",
      status: "Active",
      users: 45,
      services: 12,
      createdAt: "2023-01-15",
    },
    {
      id: "2",
      name: "Globex Industries",
      logo: "https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=256",
      industry: "Manufacturing",
      status: "Active",
      users: 32,
      services: 8,
      createdAt: "2023-02-21",
    },
    {
      id: "3",
      name: "Innovate AI",
      logo: "https://images.pexels.com/photos/8370752/pexels-photo-8370752.jpeg?auto=compress&cs=tinysrgb&w=256",
      industry: "Technology",
      status: "Inactive",
      users: 18,
      services: 5,
      createdAt: "2023-03-10",
    },
    {
      id: "4",
      name: "EduTech Academy",
      logo: "https://images.pexels.com/photos/301926/pexels-photo-301926.jpeg?auto=compress&cs=tinysrgb&w=256",
      industry: "Education",
      status: "Pending",
      users: 27,
      services: 9,
      createdAt: "2023-04-05",
    },
    {
      id: "5",
      name: "Healthcare Plus",
      logo: "https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=256",
      industry: "Healthcare",
      status: "Active",
      users: 64,
      services: 15,
      createdAt: "2023-05-12",
    },
    {
      id: "6",
      name: "Finance Group",
      logo: "https://images.pexels.com/photos/5849577/pexels-photo-5849577.jpeg?auto=compress&cs=tinysrgb&w=256",
      industry: "Finance",
      status: "Active",
      users: 39,
      services: 11,
      createdAt: "2023-06-18",
    },
  ]);

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Active":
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
      case "Inactive":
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
      case "Pending":
        return (
          <motion.span
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-yellow-50 text-yellow-600"
          >
            <Clock size={12} className="mr-1" />
            Pendiente
          </motion.span>
        );
      default:
        return null;
    }
  };

  const sortOrganizations = (a: Organization, b: Organization) => {
    let comparison = 0;

    switch (sortField) {
      case "name":
        comparison = a.name.localeCompare(b.name);
        break;
      case "industry":
        comparison = a.industry.localeCompare(b.industry);
        break;
      case "status":
        comparison = a.status.localeCompare(b.status);
        break;
      case "users":
        comparison = a.users - b.users;
        break;
      case "services":
        comparison = a.services - b.services;
        break;
      case "createdAt":
        comparison =
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        break;
      default:
        comparison = 0;
    }

    return sortDirection === "asc" ? comparison : -comparison;
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const industries = [
    "All",
    ...new Set(organizations.map((org) => org.industry)),
  ];

  const filteredOrganizations = organizations
    .filter((org) => {
      const matchesSearch = org.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesStatus =
        selectedStatus === "All" || org.status === selectedStatus;
      const matchesIndustry =
        selectedIndustry === "All" || org.industry === selectedIndustry;

      return matchesSearch && matchesStatus && matchesIndustry;
    })
    .sort(sortOrganizations);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat("es", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(date);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } },
  };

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
              Organizaciones
            </h1>
            <p className="text-xs text-neutral-500">
              Administra y visualiza las organizaciones registradas en la
              plataforma.
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              icon={<Plus size={14} />}
              className="text-xs px-3 py-1.5 bg-indigo-600 text-white hover:bg-indigo-700 border-0"
            >
              Crear Organización
            </Button>
          </motion.div>
        </div>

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
                placeholder="Buscar organizaciones..."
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
                value={selectedIndustry}
                onChange={(e) => setSelectedIndustry(e.target.value)}
              >
                {industries.map((industry) => (
                  <option key={industry} value={industry}>
                    {industry === "All" ? "Todas las industrias" : industry}
                  </option>
                ))}
              </motion.select>
            </motion.div>
          </div>

          <div className="overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            <table className="w-full whitespace-nowrap">
              <thead className="bg-gray-50 text-left text-xs text-neutral-500 border-b border-gray-200">
                <tr>
                  <th
                    className="px-6 py-4 cursor-pointer transition-colors hover:bg-gray-100"
                    onClick={() => handleSort("name")}
                  >
                    <div className="flex items-center gap-1">
                      <span>Organización</span>
                      <motion.div
                        initial={{ opacity: 0.5 }}
                        animate={{
                          opacity: sortField === "name" ? 1 : 0.5,
                          rotate:
                            sortDirection === "asc" && sortField === "name"
                              ? 0
                              : 180,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {sortField === "name" ? (
                          sortDirection === "asc" ? (
                            <ChevronUp size={14} className="text-indigo-600" />
                          ) : (
                            <ChevronDown
                              size={14}
                              className="text-indigo-600"
                            />
                          )
                        ) : (
                          <ArrowUpDown size={14} className="text-gray-400" />
                        )}
                      </motion.div>
                    </div>
                  </th>
                  <th
                    className="px-6 py-4 cursor-pointer transition-colors hover:bg-gray-100"
                    onClick={() => handleSort("status")}
                  >
                    <div className="flex items-center gap-1">
                      <span>Estado</span>
                      <motion.div
                        initial={{ opacity: 0.5 }}
                        animate={{
                          opacity: sortField === "status" ? 1 : 0.5,
                          rotate:
                            sortDirection === "asc" && sortField === "status"
                              ? 0
                              : 180,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {sortField === "status" ? (
                          sortDirection === "asc" ? (
                            <ChevronUp size={14} className="text-indigo-600" />
                          ) : (
                            <ChevronDown
                              size={14}
                              className="text-indigo-600"
                            />
                          )
                        ) : (
                          <ArrowUpDown size={14} className="text-gray-400" />
                        )}
                      </motion.div>
                    </div>
                  </th>
                  <th
                    className="px-6 py-4 cursor-pointer transition-colors hover:bg-gray-100"
                    onClick={() => handleSort("users")}
                  >
                    <div className="flex items-center gap-1">
                      <span>Usuarios</span>
                      <motion.div
                        initial={{ opacity: 0.5 }}
                        animate={{
                          opacity: sortField === "users" ? 1 : 0.5,
                          rotate:
                            sortDirection === "asc" && sortField === "users"
                              ? 0
                              : 180,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {sortField === "users" ? (
                          sortDirection === "asc" ? (
                            <ChevronUp size={14} className="text-indigo-600" />
                          ) : (
                            <ChevronDown
                              size={14}
                              className="text-indigo-600"
                            />
                          )
                        ) : (
                          <ArrowUpDown size={14} className="text-gray-400" />
                        )}
                      </motion.div>
                    </div>
                  </th>
                  <th
                    className="px-6 py-4 cursor-pointer transition-colors hover:bg-gray-100"
                    onClick={() => handleSort("services")}
                  >
                    <div className="flex items-center gap-1">
                      <span>Servicios</span>
                      <motion.div
                        initial={{ opacity: 0.5 }}
                        animate={{
                          opacity: sortField === "services" ? 1 : 0.5,
                          rotate:
                            sortDirection === "asc" && sortField === "services"
                              ? 0
                              : 180,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {sortField === "services" ? (
                          sortDirection === "asc" ? (
                            <ChevronUp size={14} className="text-indigo-600" />
                          ) : (
                            <ChevronDown
                              size={14}
                              className="text-indigo-600"
                            />
                          )
                        ) : (
                          <ArrowUpDown size={14} className="text-gray-400" />
                        )}
                      </motion.div>
                    </div>
                  </th>
                  <th
                    className="px-6 py-4 cursor-pointer transition-colors hover:bg-gray-100"
                    onClick={() => handleSort("createdAt")}
                  >
                    <div className="flex items-center gap-1">
                      <span>Creado</span>
                      <motion.div
                        initial={{ opacity: 0.5 }}
                        animate={{
                          opacity: sortField === "createdAt" ? 1 : 0.5,
                          rotate:
                            sortDirection === "asc" && sortField === "createdAt"
                              ? 0
                              : 180,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        {sortField === "createdAt" ? (
                          sortDirection === "asc" ? (
                            <ChevronUp size={14} className="text-indigo-600" />
                          ) : (
                            <ChevronDown
                              size={14}
                              className="text-indigo-600"
                            />
                          )
                        ) : (
                          <ArrowUpDown size={14} className="text-gray-400" />
                        )}
                      </motion.div>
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
                    {filteredOrganizations.map((org, index) => (
                      <motion.tr
                        key={org.id}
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
                              className="h-10 w-10 flex-shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-100"
                            >
                              <img
                                src={org.logo}
                                alt={org.name}
                                className="h-full w-full object-cover object-center"
                              />
                            </motion.div>
                            <p className="text-xs ml-4 font-medium text-gray-600">
                              {org.name}
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          {getStatusBadge(org.status)}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.5,
                              delay: index * 0.05 + 0.2,
                            }}
                            className="font-medium"
                          >
                            {org.users}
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
                            className="font-medium"
                          >
                            {org.services}
                          </motion.span>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          <motion.span
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.5,
                              delay: index * 0.05 + 0.4,
                            }}
                          >
                            {formatDate(org.createdAt)}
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
                                to={`/super_admin/organizations/${org.id}`}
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
                                    to={`/organizations`}
                                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                  >
                                    Editar
                                  </Link>
                                  <button
                                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
                                    onClick={() =>
                                      console.log(`Disable ${org.id}`)
                                    }
                                  >
                                    {org.status === "Active"
                                      ? "Desactivar"
                                      : "Activar"}
                                  </button>
                                  <button
                                    className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                    onClick={() =>
                                      console.log(`Delete ${org.id}`)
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
              {filteredOrganizations.length === 0 && isLoaded && (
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
                    No se encontraron organizaciones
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
                    <div className="h-10 w-10 bg-gray-200 rounded-md mr-4"></div>
                    <div className="flex-1 space-y-4">
                      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
