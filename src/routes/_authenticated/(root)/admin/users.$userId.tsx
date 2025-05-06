import { useQuery } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { apiClient } from "../../../../http";
import { motion } from "framer-motion";
import { useAuth } from "../../../../context/auth";
import { AtSign, Box, Camera, Check, User, X } from "lucide-react";
import { Button } from "../../../../components/ui/button";
import { InputText } from "../../../../components/ui/input-text";
import { useState } from "react";

type Automatation = {
  name: string;
  service: string;
  role: string;
};

type Organization = {
  name: string;
  role: string;
  automatations: Automatation[];
};

export const Route = createFileRoute(
  "/_authenticated/(root)/admin/users/$userId"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const param = Route.useParams();
  const { data } = useAuth();
  const [activeSection, setActiveSection] = useState("general");

  const { data: user, isPending } = useQuery({
    queryKey: ["user-details"],
    queryFn: async () => {
      const user = await apiClient.get(`/users/${param.userId}/details`);

      return user.data.data;
    },
  });

  const containerVarinats = {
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

  const fadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
  };

  return (
    <div className="p-10">
      <div className="flex flex-col items-start justify-between space-y-2 md:flex-row md:items-center md:space-y-0 mb-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold tracking-tight text-gray-700">
            Perfil
          </h1>
          <p className="text-xs text-neutral-500">
            Gestiona tus datos personales y configura tus preferencias
          </p>
        </div>
      </div>
      <div className="grid grid-cols-12 gap-6">
        <motion.div
          className="col-span-12 md:col-span-3 rounded-lg overflow-hidden"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col gap-3 w-full bg-white">
            <div className="flex flex-col items-center">
              <div className="relative mb-3 w-full h-72">
                <img
                  src={`${data?.user?.image}`}
                  alt="Foto de perfil"
                  loading="lazy"
                  className="w-full h-full object-center object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-gray-900/20 to-transparent">
                  <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center p-2">
                    <p className="text-white font-bold text-lg">
                      {data?.user?.name}
                    </p>
                    <button className="bg-indigo-600 text-white p-2 rounded-full hover:bg-indigo-700 transition-colors cursor-pointer">
                      <Camera size={16} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="w-full flex flex-col items-start gap-1 justify-between px-4">
                <div>
                  <div className="flex items-center mt-1 space-x-2">
                    <p className="text-xs text-gray-700">{data?.user?.email}</p>
                    {data?.user?.emailVerified ? (
                      <span className="bg-green-200 p-0.5 rounded-full">
                        <Check size={9} className="text-green-700" />
                      </span>
                    ) : (
                      <span className="bg-red-200 p-0.5 rounded-full">
                        <X size={9} className="text-red-700" />
                      </span>
                    )}
                  </div>
                </div>
                <div className="mt-2 flex">
                  {data?.user?.role === "user" && (
                    <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-xs font-medium rounded-full flex items-center">
                      <User size={10} className="mr-1" />
                      Usuario
                    </span>
                  )}
                  {data?.user?.role === "super_admin" && (
                    <span className="px-2 py-0.5 bg-orange-50 text-orange-600 text-xs font-medium rounded-full flex items-center">
                      <Box size={10} className="mr-1" />
                      Super Administrador
                    </span>
                  )}
                </div>
              </div>
            </div>

            <nav className="p-3">
              {/* <button
              onClick={() => setActiveSection("general")}
              className={`flex items-center w-full px-3 py-2 rounded-md text-xs mb-2 ${
                activeSection === "general"
                  ? "bg-indigo-50 text-indigo-600 font-medium"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              <User size={14} className="mr-2" />
              Información General
            </button> */}
            </nav>
          </div>
        </motion.div>
        <div className="col-span-12 md:col-span-9">
          {activeSection === "general" && (
            <motion.div
              key="general"
              initial="hidden"
              animate="visible"
              variants={fadeVariants}
              className="bg-white rounded-lg p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-sm font-semibold text-gray-600">
                  Información Personal
                </h2>
              </div>

              <motion.div
                variants={containerVarinats}
                className="grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium text-gray-700 mb-1.5"
                  >
                    Nombre completo
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                      <User size={14} />
                    </span>
                    <InputText
                      id="name"
                      // value={formData.name}
                      // onChange={handleInputChange}
                      // readOnly={!isEditing}
                      // className={`w-full pl-9 pr-3 py-2 text-xs ${
                      //   isEditing
                      //     ? "border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                      //     : "border-gray-200 bg-gray-50"
                      // } rounded-md text-xs`}
                    />
                  </div>
                </motion.div>

                <motion.div variants={itemVariants}>
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium text-gray-700 mb-1.5"
                  >
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                      <AtSign size={14} />
                    </span>
                    <InputText
                      type="email"
                      id="email"
                      // value={formData.email}
                      // onChange={handleInputChange}
                      // readOnly={
                      //   !isEditing || user.registrationType === "google"
                      // }
                      // className={`w-full pl-9 pr-3 py-2 text-xs ${
                      //   !isEditing || user.registrationType === "google"
                      //     ? "border-gray-200 bg-gray-50 cursor-not-allowed"
                      //     : "border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                      // }`}
                    />
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
