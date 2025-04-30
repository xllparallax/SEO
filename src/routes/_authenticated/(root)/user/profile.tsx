/* eslint-disable @typescript-eslint/no-unused-vars */
import { motion } from "framer-motion";
import { Button } from "../../../../components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { InputText } from "../../../../components/ui/input";
import { useState, useEffect } from "react";
import {
  X,
  Box,
  User,
  Lock,
  Edit,
  Save,
  Check,
  AtSign,
  Camera,
  LogOut,
  AlertTriangle,
} from "lucide-react";
import { useAuth } from "../../../../auth";
import { apiClient } from "../../../../http";
import { useMutation } from "@tanstack/react-query";
import { SuccessNotification } from "../../../../components/alerts";

export const Route = createFileRoute("/_authenticated/(root)/user/profile")({
  component: RouteComponent,
});

function RouteComponent() {
  const { data } = useAuth();

  const [activeSection, setActiveSection] = useState("general");
  const [isEditing, setIsEditing] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [_, setPasswordError] = useState("");

  const user = {
    registrationType: "google",
  };

  useEffect(() => {
    if (data?.user) {
      setFormData((prevData) => ({
        ...prevData,
        name: data?.user?.name || "",
        email: data?.user?.email || "",
      }));
    }
  }, [data]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [id]: value,
    }));

    if (id === "newPassword" || id === "confirmPassword") {
      validatePasswords({
        newPassword: id === "newPassword" ? value : formData.newPassword,
        confirmPassword:
          id === "confirmPassword" ? value : formData.confirmPassword,
      });
    }
  };

  const validatePasswords = ({
    newPassword,
    confirmPassword,
  }: {
    newPassword: string;
    confirmPassword: string;
  }) => {
    if (newPassword === "" && confirmPassword === "") {
      setPasswordsMatch(true);
      setPasswordError("");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordsMatch(false);
      setPasswordError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordsMatch(false);
      setPasswordError("Las contraseñas no coinciden");
    } else {
      setPasswordsMatch(true);
      setPasswordError("");
    }
  };

  const handleEditToggle = () => {
    if (isEditing) {
      resetFormData();
    }
    setIsEditing(!isEditing);
  };

  const resetFormData = () => {
    setFormData({
      name: data?.user?.name || "",
      email: data?.user?.email || "",
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
    setPasswordsMatch(true);
    setPasswordError("");
  };

  const handleSaveChanges = () => {
    if (formData.newPassword !== "" && !passwordsMatch) {
      return;
    }

    setIsEditing(false);
  };

  // const handleUpdatePassword = () => {
  //   if (!passwordsMatch || !formData.currentPassword) {
  //     return;
  //   }

  //   console.log("Actualizando contraseña");

  //   setFormData((prevData) => ({
  //     ...prevData,
  //     currentPassword: "",
  //     newPassword: "",
  //     confirmPassword: "",
  //   }));
  // };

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
                      <p className="text-xs text-gray-700">
                        {data?.user?.email}
                      </p>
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
                  <button
                    // onClick={() => {
                    //   authClient.signOut().then(() => {
                    //     window.location.reload();
                    //   });
                    // }}
                    className="cursor-pointer flex items-center w-full px-3 py-2 rounded-md text-xs text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={14} className="mr-2" />
                    Cerrar sesión
                  </button>
                </div>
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

                  {!isEditing ? (
                    <Button
                      variant="outline"
                      onClick={handleEditToggle}
                      icon={<Edit size={12} />}
                      className="flex items-center justify-center px-3 py-1.5 text-xs"
                    >
                      Editar Información
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      onClick={handleEditToggle}
                      icon={<X size={12} />}
                      className="flex items-center justify-center px-3 py-1.5 text-xs"
                    >
                      Cancelar
                    </Button>
                  )}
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
                        value={formData.name}
                        onChange={handleInputChange}
                        readOnly={!isEditing}
                        className={`w-full pl-9 pr-3 py-2 text-xs ${
                          isEditing
                            ? "border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                            : "border-gray-200 bg-gray-50"
                        } rounded-md text-xs ${!isEditing && "cursor-not-allowed"}`}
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
                    <div>
                      <div className="relative">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400">
                          <AtSign size={14} />
                        </span>
                        <InputText
                          type="email"
                          id="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          readOnly={
                            !isEditing || user.registrationType === "google"
                          }
                          className={`w-full pl-9 pr-3 py-2 text-xs ${
                            !isEditing || user.registrationType === "google"
                              ? "border-gray-200 bg-gray-50 cursor-not-allowed"
                              : "border-gray-300 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                          }`}
                        />
                      </div>
                      {user.registrationType === "google" && (
                        <p className="mt-1 text-[10px] text-gray-500">
                          Este campo no se puede editar porque iniciaste sesión
                          con Google
                        </p>
                      )}
                    </div>
                  </motion.div>
                </motion.div>

                {isEditing && (
                  <motion.div
                    variants={itemVariants}
                    className="mt-6 pt-4 border-t border-gray-100 flex justify-end"
                  >
                    <Button
                      type="button"
                      onClick={handleSaveChanges}
                      icon={<Save size={12} />}
                      className="flex items-center px-3 py-2 text-xs font-normal"
                    >
                      Guardar Cambios
                    </Button>
                  </motion.div>
                )}
              </motion.div>
            )}

            {activeSection === "security" && (
              <motion.div
                key="security"
                initial="hidden"
                animate="visible"
                variants={fadeVariants}
                className="bg-white rounded-lg p-6"
              >
                <div className="flex items-center justify-between mb-5">
                  <h2 className="text-sm font-semibold text-gray-600">
                    Seguridad
                  </h2>
                </div>

                <motion.div variants={containerVarinats}>
                  <PasswordChangeForm />
                  {/* <ForgotPassword /> */}
                  {/* {user.registrationType === "email" ? (
                    <motion.div variants={itemVariants} className="mb-6">
                      <div className="p-5 bg-white border border-gray-200 rounded-lg">
                        <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center">
                          <Lock size={14} className="mr-2 text-indigo-500" />
                          Cambiar contraseña
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <Label
                              htmlFor="currentPassword"
                              className="block text-xs font-medium text-gray-700 mb-1.5"
                            >
                              Contraseña actual
                            </Label>
                            <InputText
                              type="password"
                              id="currentPassword"
                              value={formData.currentPassword}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-xs"
                            />
                          </div>

                          <div></div>

                          <div>
                            <Label
                              htmlFor="newPassword"
                              className="block text-xs font-medium text-gray-700 mb-1.5"
                            >
                              Nueva contraseña
                            </Label>
                            <InputText
                              type="password"
                              id="newPassword"
                              value={formData.newPassword}
                              onChange={handleInputChange}
                              className={`w-full px-3 py-2 border rounded-md text-xs ${
                                !passwordsMatch && formData.newPassword
                                  ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                                  : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
                              }`}
                            />
                          </div>

                          <div>
                            <Label
                              htmlFor="confirmPassword"
                              className="block text-xs font-medium text-gray-700 mb-1.5"
                            >
                              Confirmar nueva contraseña
                            </Label>
                            <InputText
                              type="password"
                              id="confirmPassword"
                              value={formData.confirmPassword}
                              onChange={handleInputChange}
                              className={`w-full px-3 py-2 border rounded-md text-xs ${
                                !passwordsMatch && formData.confirmPassword
                                  ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                                  : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
                              }`}
                            />
                            {!passwordsMatch && formData.confirmPassword && (
                              <div className="mt-1 flex items-center">
                                <AlertTriangle
                                  size={10}
                                  className="text-red-500 mr-1"
                                />
                                <p className="text-[10px] text-red-500">
                                  {passwordError}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="mt-4 flex justify-end">
                          <button
                            onClick={handleUpdatePassword}
                            disabled={
                              !passwordsMatch ||
                              !formData.currentPassword ||
                              !formData.newPassword
                            }
                            className={`px-3 py-1.5 rounded-md text-xs font-medium ${
                              passwordsMatch &&
                              formData.currentPassword &&
                              formData.newPassword
                                ? "bg-indigo-600 text-white hover:bg-indigo-700"
                                : "bg-indigo-300 text-white cursor-not-allowed"
                            }`}
                          >
                            Actualizar contraseña
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div variants={itemVariants} className="mb-6">
                      <div className="p-5 bg-gray-50 rounded-lg">
                        <div className="flex items-center space-x-5">
                          <div className="flex justify-center items-center bg-white p-2 rounded-full">
                            <svg
                              className="h-5 w-5"
                              viewBox="0 0 24 24"
                              width="24"
                              height="24"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <g transform="matrix(1, 0, 0, 1, 27.009001, -39.238998)">
                                <path
                                  fill="#4285F4"
                                  d="M -3.264 51.509 C -3.264 50.719 -3.334 49.969 -3.454 49.239 L -14.754 49.239 L -14.754 53.749 L -8.284 53.749 C -8.574 55.229 -9.424 56.479 -10.684 57.329 L -10.684 60.329 L -6.824 60.329 C -4.564 58.239 -3.264 55.159 -3.264 51.509 Z"
                                />
                                <path
                                  fill="#34A853"
                                  d="M -14.754 63.239 C -11.514 63.239 -8.804 62.159 -6.824 60.329 L -10.684 57.329 C -11.764 58.049 -13.134 58.489 -14.754 58.489 C -17.884 58.489 -20.534 56.379 -21.484 53.529 L -25.464 53.529 L -25.464 56.619 C -23.494 60.539 -19.444 63.239 -14.754 63.239 Z"
                                />
                                <path
                                  fill="#FBBC05"
                                  d="M -21.484 53.529 C -21.734 52.809 -21.864 52.039 -21.864 51.239 C -21.864 50.439 -21.724 49.669 -21.484 48.949 L -21.484 45.859 L -25.464 45.859 C -26.284 47.479 -26.754 49.299 -26.754 51.239 C -26.754 53.179 -26.284 54.999 -25.464 56.619 L -21.484 53.529 Z"
                                />
                                <path
                                  fill="#EA4335"
                                  d="M -14.754 43.989 C -12.984 43.989 -11.404 44.599 -10.154 45.789 L -6.734 42.369 C -8.804 40.429 -11.514 39.239 -14.754 39.239 C -19.444 39.239 -23.494 41.939 -25.464 45.859 L -21.484 48.949 C -20.534 46.099 -17.884 43.989 -14.754 43.989 Z"
                                />
                              </g>
                            </svg>
                          </div>
                          <div className="flex flex-col gap-1">
                            <h3 className="text-sm text-gray-700">
                              Cuenta vinculada con Google
                            </h3>
                            <p className="text-xs text-gray-600">
                              Tu cuenta está protegida por Google. La gestión de
                              contraseñas y la autenticación se realizan a
                              través de tu cuenta de Google.
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )} */}
                </motion.div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

const PasswordChangeForm = () => {
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [passwordsMatch, setPasswordsMatch] = useState(true);
  const [passwordError, setPasswordError] = useState("");

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (name === "newPassword" || name === "confirmPassword") {
      validatePasswords({
        newPassword: name === "newPassword" ? value : formData.newPassword,
        confirmPassword:
          name === "confirmPassword" ? value : formData.confirmPassword,
      });
    }
  };

  const validatePasswords = ({
    newPassword,
    confirmPassword,
  }: {
    newPassword: string;
    confirmPassword: string;
  }) => {
    if (newPassword === "" && confirmPassword === "") {
      setPasswordsMatch(true);
      setPasswordError("");
      return;
    }

    if (newPassword.length < 6) {
      setPasswordsMatch(false);
      setPasswordError("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordsMatch(false);
      setPasswordError("Las contraseñas no coinciden");
    } else {
      setPasswordsMatch(true);
      setPasswordError("");
    }
  };

  const { mutateAsync: changePassword, isPending } = useMutation({
    mutationFn: async (data: {
      currentPassword: string;
      newPassword: string;
      confirmPassword: string;
    }) => {
      await apiClient.post("/auth/change-password", {
        currentPassword: data.currentPassword,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });
    },
    onSuccess: () => {
      SuccessNotification({ message: "Contraseña actualizada" });
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await changePassword({
      confirmPassword: formData.confirmPassword,
      currentPassword: formData.currentPassword,
      newPassword: formData.newPassword,
    });
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div variants={itemVariants} className="mb-6">
      <form
        onSubmit={handleSubmit}
        className="p-5 bg-white border border-gray-200 rounded-lg"
      >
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
            <InputText
              type="password"
              name="currentPassword"
              value={formData.currentPassword}
              onChange={handleInputChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 text-xs"
            />
          </div>

          <div className="hidden md:block"></div>

          <div>
            <label
              htmlFor="newPassword"
              className="block text-xs font-medium text-gray-700 mb-1.5"
            >
              Nueva contraseña
            </label>
            <InputText
              type="password"
              value={formData.newPassword}
              onChange={handleInputChange}
              name="newPassword"
              className={`w-full px-3 py-2 border rounded-md text-xs ${
                !passwordsMatch && formData.newPassword
                  ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                  : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
              }`}
            />
            {!passwordsMatch && formData.newPassword && (
              <div className="mt-1 flex items-center">
                <AlertTriangle size={10} className="text-red-500 mr-1" />
                <p className="text-[10px] text-red-500">{passwordError}</p>
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-xs font-medium text-gray-700 mb-1.5"
            >
              Confirmar nueva contraseña
            </label>
            <InputText
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              className={`w-full px-3 py-2 border rounded-md text-xs ${
                !passwordsMatch && formData.confirmPassword
                  ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                  : "border-gray-300 focus:ring-indigo-500 focus:border-indigo-500"
              }`}
            />
            {!passwordsMatch && formData.confirmPassword && (
              <div className="mt-1 flex items-center">
                <AlertTriangle size={10} className="text-red-500 mr-1" />
                <p className="text-[10px] text-red-500">{passwordError}</p>
              </div>
            )}
          </div>
        </div>

        <div className="mt-4 flex justify-end">
          <Button
            disabled={
              !passwordsMatch ||
              !formData.currentPassword ||
              !formData.newPassword
            }
            className={`px-3 py-1.5 rounded-md text-xs font-medium ${
              passwordsMatch && formData.currentPassword && formData.newPassword
                ? ""
                : "opacity-60 cursor-not-allowed"
            }`}
            isLoading={isPending}
          >
            Actualizar contraseña
          </Button>
        </div>
      </form>
    </motion.div>
  );
};
