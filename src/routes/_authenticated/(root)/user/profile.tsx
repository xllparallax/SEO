import { motion } from "framer-motion";
import { redirect } from "@tanstack/react-router";
import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { userQueryOptions } from "../../../../../lib/api";
import {
  User,
  Lock,
  Check,
  AtSign,
  Shield,
  LogOut,
  Camera,
  Smartphone,
} from "lucide-react";

export const Route = createFileRoute("/_authenticated/(root)/user/profile")({
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;
    try {
      const user = await queryClient.fetchQuery(userQueryOptions);
      if (!user) {
        throw new Error("Not credentials");
      }
    } catch (error) {
      console.log({ error });
      throw redirect({ to: "/login" });
    }
  },
  component: RouteComponent,
});

function RouteComponent() {
  const [activeSection, setActiveSection] = useState("general");

  // Simulamos datos del usuario
  const user = {
    name: "Aimar",
    email: "user@ianebula.com",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1064&q=80",
    role: "Usuario",
    registrationType: "email", // "email" o "google"
    verified: true,
  };

  // Variantes para animaciones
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

  const fadeVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.3 } },
  };

  return (
    <div
      className="w-full h-full overflow-y-auto bg-gray-50"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="p-10">
        <div className="flex flex-col items-start justify-between space-y-2 md:flex-row md:items-center md:space-y-0 mb-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-gray-700">
              Perfil
            </h1>
            <p className="text-sm text-neutral-500">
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
            <div className="w-full bg-white">
              <div className="border-b border-gray-100 flex flex-col items-center">
                <div className="relative mb-3 w-full h-52">
                  <img
                    src={user.avatar}
                    alt="Foto de perfil"
                    className="w-full h-full object-center object-cover"
                  />
                  <p>{user.name}</p>
                  <button className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1 rounded-full hover:bg-indigo-700 transition-colors">
                    <Camera size={12} />
                  </button>
                </div>
                <h2 className="text-sm font-medium text-gray-800">
                  {user.name}
                </h2>
                <div className="flex items-center mt-1 space-x-1">
                  <p className="text-xs text-gray-500">{user.email}</p>
                  {user.verified && (
                    <span className="text-green-500">
                      <Check size={10} />
                    </span>
                  )}
                </div>
                <div className="mt-2 flex">
                  <span className="px-2 py-0.5 bg-indigo-50 text-indigo-600 text-xs font-medium rounded-full flex items-center">
                    <User size={10} className="mr-1" />
                    {user.role}
                  </span>
                </div>
              </div>

              <nav className="p-3">
                <button
                  onClick={() => setActiveSection("general")}
                  className={`flex items-center w-full px-3 py-2 rounded-md text-xs mb-2 ${
                    activeSection === "general"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <User size={14} className="mr-2" />
                  Información General
                </button>

                <button
                  onClick={() => setActiveSection("security")}
                  className={`flex items-center w-full px-3 py-2 rounded-md text-xs mb-2 ${
                    activeSection === "security"
                      ? "bg-indigo-50 text-indigo-600 font-medium"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <Lock size={14} className="mr-2" />
                  Seguridad
                </button>

                <div className="mt-4 border-t border-gray-100 pt-3">
                  <button className="flex items-center w-full px-3 py-2 rounded-md text-xs text-red-600 hover:bg-red-50">
                    <LogOut size={14} className="mr-2" />
                    Cerrar sesión
                  </button>
                </div>
              </nav>
            </div>
          </motion.div>

          {/* Contenido principal */}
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
                  <h2 className="text-md font-semibold text-gray-600">
                    Información Personal
                  </h2>
                  <span className="text-xs px-2 py-0.5 bg-green-50 text-green-600 rounded-md flex items-center">
                    <Check size={10} className="mr-1" />
                    Verificado
                  </span>
                </div>

                <motion.div
                  variants={containerVariants}
                  className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >
                  <motion.div variants={itemVariants}>
                    <label
                      htmlFor="fullName"
                      className="block text-xs font-medium text-gray-700 mb-1.5"
                    >
                      Nombre completo
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                        <User size={14} />
                      </span>
                      <input
                        type="text"
                        id="fullName"
                        defaultValue={user.name}
                        className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-xs"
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
                      <input
                        type="email"
                        id="email"
                        defaultValue={user.email}
                        readOnly={user.registrationType === "google"}
                        className={`w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md text-xs ${
                          user.registrationType === "google"
                            ? "bg-gray-50 cursor-not-allowed"
                            : "focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                        }`}
                      />
                      {user.registrationType === "google" && (
                        <div className="mt-1 text-[10px] text-gray-500">
                          Este campo no se puede editar porque iniciaste sesión
                          con Google
                        </div>
                      )}
                    </div>
                  </motion.div>

                  <motion.div variants={itemVariants} className="md:col-span-2">
                    <label
                      htmlFor="bio"
                      className="block text-xs font-medium text-gray-700 mb-1.5"
                    >
                      Biografía
                    </label>
                    <textarea
                      id="bio"
                      rows={3}
                      placeholder="Escribe una breve descripción sobre ti..."
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-xs"
                    ></textarea>
                  </motion.div>
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="mt-6 pt-4 border-t border-gray-100 flex justify-end"
                >
                  <button
                    type="button"
                    className="px-3 py-2 bg-indigo-600 text-white rounded-md text-xs font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Guardar Cambios
                  </button>
                </motion.div>
              </motion.div>
            )}

            {activeSection === "security" && (
              <motion.div
                key="security"
                initial="hidden"
                animate="visible"
                variants={fadeVariants}
                className="bg-white rounded-lg border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-md font-semibold text-gray-600">
                    Seguridad
                  </h2>
                  <span className="text-xs px-2 py-0.5 bg-yellow-50 text-yellow-600 rounded-md flex items-center">
                    <Shield size={10} className="mr-1" />
                    Protección media
                  </span>
                </div>

                <motion.div variants={containerVariants}>
                  {user.registrationType === "email" ? (
                    <motion.div variants={itemVariants} className="mb-6">
                      <div className="p-5 bg-white border border-gray-200 rounded-lg">
                        <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                          <Lock size={14} className="mr-2 text-indigo-500" />
                          Cambiar contraseña
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label
                              htmlFor="currentPassword"
                              className="block text-xs font-medium text-gray-700 mb-1.5"
                            >
                              Contraseña actual
                            </label>
                            <input
                              type="password"
                              id="currentPassword"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-xs"
                            />
                          </div>

                          <div></div>

                          <div>
                            <label
                              htmlFor="newPassword"
                              className="block text-xs font-medium text-gray-700 mb-1.5"
                            >
                              Nueva contraseña
                            </label>
                            <input
                              type="password"
                              id="newPassword"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-xs"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="confirmPassword"
                              className="block text-xs font-medium text-gray-700 mb-1.5"
                            >
                              Confirmar nueva contraseña
                            </label>
                            <input
                              type="password"
                              id="confirmPassword"
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-xs"
                            />
                          </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                          <button className="px-3 py-1.5 bg-indigo-600 text-white rounded-md text-xs font-medium hover:bg-indigo-700">
                            Actualizar contraseña
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div variants={itemVariants} className="mb-6">
                      <div className="p-5 bg-gray-50 rounded-lg border border-gray-200">
                        <div className="flex">
                          <div className="mr-4 bg-indigo-100 p-2 rounded-full">
                            <Lock size={16} className="text-indigo-600" />
                          </div>
                          <div>
                            <h3 className="text-sm font-medium text-gray-700 mb-1">
                              Cuenta vinculada con Google
                            </h3>
                            <p className="text-xs text-gray-600">
                              Tu cuenta está protegida por Google. La gestión de
                              contraseñas y la autenticación se realizan a
                              través de tu cuenta de Google.
                            </p>
                            <div className="mt-3 flex space-x-2">
                              <button className="px-3 py-1.5 bg-indigo-600 text-white text-xs rounded-md hover:bg-indigo-700">
                                Gestionar en Google
                              </button>
                              <button className="px-3 py-1.5 border border-gray-300 text-gray-700 text-xs rounded-md hover:bg-gray-50">
                                Desconectar
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>

                <motion.div
                  variants={itemVariants}
                  className="mt-6 pt-4 border-t border-gray-100 flex justify-end"
                >
                  <button
                    type="button"
                    className="px-3 py-2 bg-indigo-600 text-white rounded-md text-xs font-medium hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    Guardar Cambios
                  </button>
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
