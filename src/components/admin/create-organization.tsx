import { useState } from "react";
import { Button } from "../ui/button";
import { Modal } from "../ui/modal";
import { AnimatePresence, motion } from "framer-motion";
import { InputText, Label } from "../ui/input";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { apiClient } from "../../http";
import { v4 as uuid } from "uuid";
import { AlertCircle, Check } from "lucide-react";
import axios from "axios";
import { AlertNotification } from "../alerts";

const CreateOrganizationSchema = z.object({
  name: z.string().min(1, "El nombre es requerido"),
});

type CreateOrganization = z.infer<typeof CreateOrganizationSchema>;

function slug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9\-]/g, "");
}

export function CreateOrganization() {
  const [open, setOpen] = useState(false);
  const [organization, setOrganization] = useState({
    name: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const { mutateAsync: createOrganization, isPending } = useMutation({
    mutationKey: ["create-organization"],
    mutationFn: async (data: CreateOrganization) => {
      await apiClient.post("/organizations", {
        id: uuid(),
        name: data.name,
        slug: slug(data.name),
        logo: "",
        createdAt: new Date(),
        isActive: true,
      });
    },
    onSuccess: () => {
      setIsSuccess(true);
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        AlertNotification({ message: error.response?.data.message });
      }
    },
  });

  const handleClose = () => {
    setOpen(!open);
  };

  const handleCreateOrganization = () => {
    setError(null);

    const validationResult = CreateOrganizationSchema.safeParse(organization);

    if (!validationResult.success) {
      const formattedError = validationResult.error.format();
      if (formattedError.name?._errors?.length) {
        setError(formattedError.name._errors[0]);
      } else {
        setError("Por favor complete todos los campos correctamente");
      }
      return;
    }

    createOrganization(organization);
  };

  const fadeInVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.4 } },
  };

  return (
    <div>
      <Button onClick={() => setOpen(!open)} variant="outline">
        Crear organización
      </Button>
      <Modal open={open} onClose={handleClose} className="h-auto w-96 p-6">
        <div className="w-full mt-4">
          <h1 className="mb-2 font-bold text-2xl">Crear Organización</h1>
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
                  ¡Creación completada!
                </h3>
                <p className="text-sm text-gray-500 text-center">
                  Se ha creado la organización {organization.name}
                </p>
              </motion.div>
            )}

            {!isSuccess && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <Label>Nombre</Label>
                  <div className="relative">
                    <InputText
                      type="name"
                      id="name"
                      value={organization?.name}
                      onChange={(e) =>
                        setOrganization((prev) => ({
                          ...prev,
                          name: e.target.value,
                        }))
                      }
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

                <div className="flex justify-end space-x-3">
                  <Button variant="outline" onClick={handleClose}>
                    Cancelar
                  </Button>
                  <Button onClick={handleCreateOrganization}>
                    {isPending ? (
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
                        Creando...
                      </div>
                    ) : (
                      "Crear organización"
                    )}
                  </Button>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </Modal>
    </div>
  );
}
