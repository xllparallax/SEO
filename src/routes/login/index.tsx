import axios from "axios";
import { Logo } from "../../components/ui/logo";
import { Info } from "lucide-react";
import { Button } from "../../components/ui/button";
import { useState } from "react";
import { apiClient } from "../../http";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { DecorativeArea } from "./-components/decorative-area";
import { createFileRoute } from "@tanstack/react-router";
import { AlertNotification } from "../../components/ui/alerts";
import { FloatingLabelInput } from "../../components/ui/floating-label-input";

type UserSignIn = {
  email: string;
  password: string;
};

function Login() {
  const [user, setUser] = useState<UserSignIn>({
    email: "",
    password: "",
  });

  const queryClient = useQueryClient();

  const {
    mutateAsync: signIn,
    isPending,
  } = useMutation({
    mutationKey: ["signIn"],
    mutationFn: async (data: UserSignIn) => {
      console.log("🚀 Starting login request...", {
        email: data.email,
        withCredentials: true,
        baseURL: apiClient.defaults.baseURL,
      });
      
      const response = await apiClient.post(
        "/auth/sign-in",
        {
          email: data.email,
          password: data.password,
        },
        {
          withCredentials: true,
        }
      );
      
      console.log("🎯 Login response:", {
        status: response.status,
        data: response.data,
        headers: response.headers,
      });
      
      // Check if cookies are visible (they won't be due to httpOnly)
      console.log("🍪 Document cookies after login:", document.cookie);
      
      return response.data;
    },
    onSuccess: async (data) => {
      console.log("✅ Login successful:", data);
      
      // Clear the cache to ensure fresh data
      queryClient.clear();
      
      // Increase delay for Safari
      const delay = navigator.userAgent.includes("Safari") && !navigator.userAgent.includes("Chrome") ? 500 : 100;
      console.log(`⏱️ Waiting ${delay}ms before redirect (Safari: ${navigator.userAgent.includes("Safari") && !navigator.userAgent.includes("Chrome")})`);
      
      await new Promise(resolve => setTimeout(resolve, delay));
      
      // Check session immediately
      try {
        console.log("🔍 Checking session after login...");
        const sessionResponse = await apiClient.get("/session");
        console.log("🔐 Session check result:", sessionResponse.data);
      } catch (error) {
        console.error("❌ Session check failed:", error);
      }
      
      // Use replace to prevent back button issues
      console.log("🚦 Redirecting to home...");
      window.location.replace("/");
    },
    onError: (error) => {
      console.error("❌ Login error:", error);
      if (axios.isAxiosError(error)) {
        console.error("📊 Error details:", {
          status: error.response?.status,
          data: error.response?.data,
          headers: error.response?.headers,
        });
        AlertNotification({ 
          message: error.response?.data?.message || "Error al iniciar sesión" 
        });
      }
    },
  });

  const handleOnSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!user.email || !user.password) {
      AlertNotification({ message: "Por favor completa todos los campos" });
      return;
    }

    await signIn({ email: user.email, password: user.password });
  };

  return (
    <div className="h-screen w-full flex items-center justify-center bg-[#fbfbff] dark:bg-gray-900">
      <div className="flex items-center justify-center flex-1 h-full w-full p-7 md:p-5">
        <section
          className="flex flex-col gap-7 w-96 h-auto"
          aria-labelledby="login-title"
        >
          <header>
            <Logo />
          </header>

          <header className="flex flex-col gap-2">
            <h1
              id="login-title"
              className="text-xl dark:text-white font-semibold"
            >
              Acceder a una cuenta 👋
            </h1>
            <p className="text-sm text-neutral-500">
              Bienvenido de nuevo. Ingresa tus credenciales para continuar.
            </p>
          </header>

          <form
            className="flex flex-col gap-7"
            onSubmit={handleOnSubmit}
            aria-label="Formulario de inicio de sesión"
            noValidate
          >
            <fieldset className="flex flex-col gap-5">
              <legend className="sr-only">Credenciales de acceso</legend>

              <FloatingLabelInput
                label="Email"
                value={user.email}
                type="email"
                placeholder="rXbYI@example.com"
                onChange={(e) => setUser({ ...user, email: e })}
                aria-describedby="email-help"
                required
              />

              <FloatingLabelInput
                label="Contraseña"
                value={user.password}
                type="password"
                placeholder="••••••••"
                onChange={(e) => setUser({ ...user, password: e })}
                aria-describedby="password-help"
                required
              />
            </fieldset>

            <Button
              isLoading={isPending}
              type="submit"
              className="flex items-center justify-center text-sm font-normal px-4 py-3 bg-indigo-500"
              disabled={isPending}
              aria-describedby="submit-help"
            >
              Iniciar Sesión
            </Button>

            <div
              className="relative"
              role="separator"
              aria-label="O continuar con"
            >
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center">
                <span className="text-xs px-2 bg-white text-neutral-600">
                  O continuar con
                </span>
              </div>
            </div>

            <aside
              className="flex items-center justify-center gap-3"
              aria-label="Información sobre métodos de autenticación futuros"
            >
              <div
                className="flex items-center justify-center p-1 rounded-full bg-indigo-400"
                aria-hidden="true"
              >
                <Info size={17} className="text-white" />
              </div>
              <p className="text-xs text-neutral-600">
                Muy pronto nuevas <br /> formas de inicio de sesión.
              </p>
            </aside>
          </form>
        </section>
      </div>
      <DecorativeArea />
    </div>
  );
}

export const Route = createFileRoute("/login/")({
  component: Login,
});
