import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { Loader } from "lucide-react";
import { apiClient } from "../../../http";
import axios from "axios";
import { Label } from "../../../components/ui/label";
import { InputText } from "../../../components/ui/input-text";
import { Button } from "../../../components/ui/button";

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
  | "completed"
  | "not_found"
  | "user_alredy_created";

interface VerificationData {
  email: string;
  token: string;
  userIsAlreadyCreated: boolean;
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

  const { data: invitation, isLoading: isVerifying } = useQuery({
    queryKey: ["invitation", search.token],
    queryFn: async () => {
      try {
        const response = await apiClient.get<{ data: VerificationData }>(
          `/invitations/verify?token=${search.token}`
        );

        if (response.data.data.userIsAlreadyCreated) {
        }
        setStatus("valid");

        return response.data.data;
      } catch (error) {
        if (axios.isAxiosError(error)) {
          const errorMessage = error?.response?.data.message;

          if (errorMessage === "This invitation has already been accepted") {
            setStatus("already_accepted");
          }

          if (errorMessage === "This invitation has expired") {
            setStatus("expired");
          }

          if (errorMessage === "Invitation not found") {
            setStatus("not_found");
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
      if (!invitation) throw new Error("No hay datos de verificación");

      const response = await apiClient.post("/auth/registration/complete", {
        email: invitation.email,
        verificationToken: invitation.token,
        password: formData.password,
        name: formData.name,
      });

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

    if (!validateForm() || !invitation) return;

    completeRegistration();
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
        <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl">
          <Loader className="animate-spin" />
          <p className="mt-4 text-gray-600">Verificando invitación...</p>
        </div>
      );
    }

    switch (status) {
      case "valid":
        return (
          <div className="p-6 bg-white rounded-xl">
            <h2 className="text-2xl font-bold mb-4">Completa tu registro</h2>
            <p className="text-gray-600 mb-6">
              Has sido invitado a unirte a <strong>nuestra plataforma</strong>.
              Por favor, completa la información para finalizar tu registro.
            </p>

            {message && (
              <div className="p-3 mb-4 bg-red-50 border border-red-200 text-red-700 rounded-md">
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <Label htmlFor="email">Email</Label>
                <InputText
                  id="email"
                  value={invitation?.email || ""}
                  disabled
                  className="bg-gray-100"
                />
              </div>

              <div className="mb-4">
                <Label htmlFor="name">Nombre completo</Label>
                <InputText
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  error={errors.name}
                />
              </div>

              <div className="mb-4">
                <Label htmlFor="password">Contraseña</Label>
                <InputText
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                />
              </div>

              <div className="mb-6">
                <Label htmlFor="confirmPassword">Confirmar contraseña</Label>
                <InputText
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                />
              </div>

              <div className="flex justify-center">
                <Button type="submit" disabled={!isError && isSubmitting}>
                  Completar registro
                </Button>
              </div>
            </form>
          </div>
        );

      case "completed":
        return (
          <div className="p-6 text-center bg-white rounded-xl">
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

      case "not_found":
        return (
          <div className="flex flex-col items-center justify-center p-6 bg-white rounded-xl">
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
            <p className=" text-gray-600">Invitación no encontrada</p>
          </div>
        );

      case "expired":
      case "invalid":
      case "already_accepted":
        return (
          <div className="p-6 text-center bg-white rounded-xl">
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
            <Link to="/login">Ir a iniciar sesión</Link>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-yellow-500 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md shadow-lg">{renderContent()}</div>
    </div>
  );
}
