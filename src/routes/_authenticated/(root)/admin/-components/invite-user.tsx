import { AlertCircle, Check, Mail, Send } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { z } from "zod";
import { v4 as uuid } from "uuid";
import { apiClient } from "../../../../../http";
import { Button } from "../../../../../components/ui/button";
import { Modal } from "../../../../../components/ui/modal";
import { Label } from "../../../../../components/ui/label";
import { InputText } from "../../../../../components/ui/input-text";

interface Role {
  id: string;
  name: string;
}

interface Organization {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  createdAt: string;
}

const UserToInviteSchema = z
  .object({
    organizationId: z.string().min(1, "La organización es requerida"),
    roleId: z.string().min(1, "El rol es requerido"),
    email: z.string().email("El correo electrónico no es válido"),
  })
  .strict();

type UserToInvite = z.infer<typeof UserToInviteSchema>;

function formatRoleName(role: string): string {
  return role
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");
}

export function InviteUser() {
  const [open, setOpen] = useState<boolean>(false);
  const [userToInvite, setUserToInvite] = useState<UserToInvite>({
    email: "",
    roleId: "",
    organizationId: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const { data: roles, isPending: isRolesLoading } = useQuery<Role[]>({
    queryKey: ["roles"],
    queryFn: async () => {
      const response = await apiClient.get<Role[]>("/roles");

      return response.data.map((role) => ({
        id: role.id,
        name: formatRoleName(role.name),
      }));
    },
  });

  const { data: organizations } = useQuery<Role[]>({
    queryKey: ["organizations"],
    queryFn: async () => {
      const response = await apiClient.get<Organization[]>("/organizations");

      return response.data;
    },
  });

  const { mutate: sendInvitation, isPending: isSending } = useMutation({
    mutationFn: async (userData: UserToInvite) => {
      const response = await apiClient.post(
        `/organizations/${userToInvite.organizationId}/invite`,
        {
          id: uuid(),
          email: userData.email,
          roleId: userData.roleId,
        }
      );

      return response.data;
    },
    onSuccess: () => {
      setIsSuccess(true);
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        setError(
          error.response?.data?.message || "Error al enviar la invitación"
        );
      } else {
        setError("Error al enviar la invitación");
      }
    },
  });

  const handleInvite = () => {
    setError(null);

    const validationResult = UserToInviteSchema.safeParse(userToInvite);

    if (!validationResult.success) {
      const formattedError = validationResult.error.format();
      if (formattedError.email?._errors?.length) {
        setError(formattedError.email._errors[0]);
      } else if (formattedError.roleId?._errors?.length) {
        setError(formattedError.roleId._errors[0]);
      } else {
        setError("Por favor complete todos los campos correctamente");
      }
      return;
    }

    sendInvitation(userToInvite);
  };

  const handleClose = () => {
    setOpen(false);
    setTimeout(() => {
      setIsSuccess(false);
      setUserToInvite({
        email: "",
        roleId: "",
        organizationId: "",
      });
      setError(null);
    }, 300);
  };

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <div>
      <Button
        onClick={() => setOpen(!open)}
        variant="outline"
        icon={<Mail size={14} />}
      >
        Invitar Usuario
      </Button>
      <Modal open={open} onClose={handleClose} className="h-auto w-96 p-6">
        <div className="w-full mt-4">
          <h1 className="mb-2 font-bold text-2xl">Invitar Usuario</h1>
          <AnimatePresence mode="wait">
            {isSuccess && (
              <motion.div
                key="success"
                variants={fadeInVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="flex flex-col items-center justify-center py-8"
              >
                <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Check size={24} className="text-green-600" />
                </div>
                <h3 className="text-base font-medium text-gray-900 mb-1">
                  ¡Invitación enviada!
                </h3>
                <p className="text-sm text-gray-500 text-center">
                  Se ha enviado una invitación al correo {userToInvite.email}
                </p>
              </motion.div>
            )}
            {!isSuccess && (
              <motion.div
                key="form"
                variants={fadeInVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="flex flex-col gap-4"
              >
                <p className="text-xs text-neutral-500">
                  Ingresa el correo electrónico de la persona a invitar.
                </p>

                <div className="flex flex-col gap-5">
                  <div className="flex flex-col">
                    <Label>Correo electrónico</Label>
                    <div className="relative">
                      <InputText
                        type="email"
                        id="email"
                        value={userToInvite?.email}
                        onChange={(e) =>
                          setUserToInvite((prev) => ({
                            ...prev,
                            email: e.target.value,
                          }))
                        }
                        placeholder="correo@ejemplo.com"
                        className={`text-xs bg-gray-50 border-none ${
                          error ? "border-red-300" : "border-gray-300"
                        } rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
                      />
                      {error && (
                        <div className="absolute flex items-center justify-center inset-y-0 right-2 rounded-full">
                          <AlertCircle
                            size={20}
                            className="text-red-500 bg-red-100 p-0.5 rounded-full"
                          />
                        </div>
                      )}
                    </div>
                    {error && (
                      <p className="ml-2 mt-2 text-xs text-red-600">{error}</p>
                    )}
                  </div>

                  <div className="flex flex-col">
                    <Label>Rol</Label>
                    <select
                      id="role"
                      value={userToInvite.roleId}
                      onChange={(e) =>
                        setUserToInvite((prev) => ({
                          ...prev,
                          roleId: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    >
                      <option value="">Seleccionar rol</option>
                      {roles?.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.name}
                        </option>
                      ))}
                    </select>
                    <p className="mt-1 text-xs text-gray-500">
                      Este rol definirá los permisos que tendrá el usuario en la
                      plataforma.
                    </p>
                  </div>
                  <div className="flex flex-col">
                    <Label>Organización</Label>
                    <select
                      id="role"
                      value={userToInvite.organizationId}
                      onChange={(e) =>
                        setUserToInvite((prev) => ({
                          ...prev,
                          organizationId: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                    >
                      <option value="">Seleccionar organización</option>
                      {organizations?.map((organization) => (
                        <option key={organization.id} value={organization.id}>
                          {organization.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={handleClose}>
                    Cancelar
                  </Button>
                  <Button
                    onClick={handleInvite}
                    disabled={isSending || isRolesLoading}
                    icon={<Send size={14} />}
                  >
                    {isSending ? (
                      <div className="flex items-center">
                        <svg
                          className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Enviando...
                      </div>
                    ) : (
                      "Enviar invitación"
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Modal>
    </div>
  );
}
