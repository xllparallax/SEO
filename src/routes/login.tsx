/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Logo } from "../components/logo";
import { useMutation } from "@tanstack/react-query";
import { Button } from "../components/ui/button";
import axios from "axios";
import { AlertNotification } from "../components/alerts";
import { apiClient } from "../http";

type UserSignIn = {
  email: string;
  password: string;
};

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [user, setUser] = useState<UserSignIn>({
    email: "",
    password: "",
  });

  const {
    mutateAsync: signIn,
    isPending,
    isError,
  } = useMutation({
    mutationKey: ["signIn"],
    mutationFn: async (data: UserSignIn) => {
      await apiClient.post(
        "/auth/sign-in",
        {
          email: data.email,
          password: data.password,
        },
        {
          withCredentials: true,
        }
      );
    },
    onSuccess: () => {
      window.location.href = "/";
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        AlertNotification({ message: error.response?.data.message });
      }
    },
  });

  const handleOnSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    signIn({ email: user.email, password: user.password });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 to-yellow-500 flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-xl shadow-xl overflow-hidden">
        <div className="px-6 py-12">
          <div className="flex flex-col items-center mb-8">
            <Logo />
            <h2 className="mt-4 text-3xl font-bold text-gray-900">
              Bienvenido a Nebula
            </h2>
            <p className="mt-2 text-gray-600">
              Inicia sesión para acceder a tu panel
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleOnSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Correo electrónico
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500"
                  placeholder="tu@ejemplo.com"
                  onChange={(e) =>
                    setUser((prev) => ({
                      ...prev,
                      email: e.target.value,
                    }))
                  }
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700"
              >
                Contraseña
              </label>
              <div className="mt-1 relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  required
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-pink-500 focus:border-pink-500"
                  placeholder="••••••••"
                  onChange={(e) =>
                    setUser((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5 text-gray-400" />
                  ) : (
                    <Eye className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 rounded"
                />
                <label
                  htmlFor="remember-me"
                  className="ml-2 block text-sm text-gray-700"
                >
                  Recordarme
                </label>
              </div>

              <div className="text-sm">
                <a
                  href="#"
                  className="font-medium text-pink-600 hover:text-pink-500"
                >
                  ¿Olvidaste tu contraseña?
                </a>
              </div>
            </div>

            <div>
              <Button
                type="submit"
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500"
                isLoading={!isError && isPending}
                disabled={!isError && isPending}
              >
                Iniciar sesión
              </Button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  O continuar con
                </span>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-sm text-gray-600">
            <p>
              ¿No tienes una cuenta?{" "}
              <a
                href="#"
                className="font-medium text-pink-600 hover:text-pink-500"
              >
                Solicitar acceso
              </a>
            </p>
          </div>

          <div className="mt-4 text-center">
            <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">
              Volver a la página principal
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export const Route = createFileRoute("/login")({
  // beforeLoad: async ({ context }) => {
  //   const queryClient = context.queryClient;

  //   const data = await queryClient.ensureQueryData(userQueryOptions);

  //   if (data?.user) {
  //     throw redirect({ to: "/" });
  //   }
  // },
  component: Login,
});
