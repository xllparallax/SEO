import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import axios from "axios";
import { InputText } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import Card from "../../../components/ui/card";
import { Loader } from "lucide-react";
import { apiClient } from "../../../http";

export const Route = createFileRoute("/invitations/verify/")({
  component: RouteComponent,
  validateSearch: (search) => {
    return {
      token: search.token as string,
    };
  },
});

type InvitationStatus =
  | "loading"
  | "valid"
  | "invalid"
  | "expired"
  | "already_accepted"
  | "completed";

interface VerificationData {
  email: string;
  token: string;
  organizationId: string;
  organizationName: string;
  roleId: string;
  roleName: string;
}

function RouteComponent() {
  const navigate = useNavigate();
  const search = Route.useSearch();

  const [status, setStatus] = useState<InvitationStatus>("loading");
  const [message, setMessage] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: verificationData, isLoading: isVerifying } = useQuery({
    queryKey: ["invitation", search.token],
    queryFn: async () => {
      try {
        const response = await apiClient.get<{ data: VerificationData }>(
          `/invitations/verify?token=${search.token}`
        );

        setStatus("valid");

        return response.data.data;
      } catch (error) {
        if (axios.isAxiosError(error)) {
          const errorMessage = error?.response?.data.message;

          if (errorMessage.includes("Esta invitación ya ha sido aceptada")) {
            setStatus("already_accepted");
          }

          setMessage(error?.response?.data.message);
        } else {
          setMessage("Error al verificar la invitación.");
          setStatus("invalid");
        }

        throw error;
      }
    },
    enabled: !!search.token,
    retry: false,
  });

  const {
    mutate: completeRegistration,
    isPending: isSubmitting,
    isError,
  } = useMutation({
    mutationFn: async () => {
      if (!verificationData) throw new Error("No hay datos de verificación");

      const response = await axios.post(
        "http://localhost:3000/auth/registration/complete",
        {
          email: verificationData.email,
          verificationToken: verificationData.token,
          password: formData.password,
          name: formData.name,
        }
      );

      return response.data;
    },
    onSuccess: () => {
      setStatus("completed");

      navigate({ to: "/login" });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const errorData = error.response?.data;
        setMessage(errorData.message);
      }
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "El nombre es obligatorio";
    }

    if (!formData.password) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (formData.password.length < 8) {
      newErrors.password = "La contraseña debe tener al menos 8 caracteres";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm() || !verificationData) return;

    completeRegistration();
  };

  const goToLogin = () => {
    navigate({ to: "/login" });
  };

  useEffect(() => {
    if (!search.token) {
      setStatus("invalid");
      setMessage("Token de invitación no proporcionado.");
    }
  }, [search.token]);

  const renderContent = () => {
    if (isVerifying || status === "loading") {
      return (
        <div className="flex flex-col items-center justify-center p-6">
          <Loader className="animate-spin" />
          <p className="mt-4 text-gray-600">Verificando invitación...</p>
        </div>
      );
    }

    switch (status) {
      case "valid":
        return (
          <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Completa tu registro</h2>
            <p className="text-gray-600 mb-6">
              Has sido invitado a unirte a{" "}
              <strong>
                {verificationData?.organizationName || "nuestra plataforma"}
              </strong>
              . Por favor, completa la información para finalizar tu registro.
            </p>

            {message && (
              <div className="p-3 mb-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-1"
                >
                  Email
                </label>
                <InputText
                  id="email"
                  value={verificationData?.email || ""}
                  disabled
                  className="bg-gray-100"
                />
              </div>

              <div className="mb-4">
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-1"
                >
                  Nombre completo
                </label>
                <InputText
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                )}
              </div>

              <div className="mb-4">
                <label
                  htmlFor="password"
                  className="block text-sm font-medium mb-1"
                >
                  Contraseña
                </label>
                <InputText
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                />
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1">{errors.password}</p>
                )}
              </div>

              <div className="mb-6">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium mb-1"
                >
                  Confirmar contraseña
                </label>
                <InputText
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              <Button
                isLoading={!isError && isSubmitting}
                type="submit"
                className="w-full"
                disabled={!isError && isSubmitting}
              >
                Completar registro
              </Button>
            </form>
          </div>
        );

      case "completed":
        return (
          <div className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 mb-4">
              <svg
                className="w-8 h-8 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">¡Registro completado!</h2>
            <p className="text-gray-600 mb-6">
              Tu cuenta ha sido creada exitosamente. Serás redirigido a la
              página de inicio de sesión automáticamente.
            </p>
            <div className="flex items-center justify-center">
              <Loader className="animate-spin mr-2" size={16} />
              <span className="text-gray-500">Redirigiendo...</span>
            </div>
          </div>
        );

      case "expired":
      case "invalid":
      case "already_accepted":
        return (
          <div className="p-6 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
              <svg
                className="w-8 h-8 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold mb-2">
              No se puede procesar la invitación
            </h2>
            <p className="text-gray-600 mb-6">{message}</p>
            <Button onClick={goToLogin}>Ir a iniciar sesión</Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <Card className="w-full max-w-md shadow-lg">{renderContent()}</Card>
    </div>
  );
}
