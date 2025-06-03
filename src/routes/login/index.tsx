import axios from "axios";
import { Logo } from "../../components/ui/logo";
import { Info } from "lucide-react";
// import ImgRoot from "../../../public/imgs/root.webp";
import { Button } from "../../components/ui/button";
import { useState } from "react";
import { apiClient } from "../../http";
import { useMutation } from "@tanstack/react-query";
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
    <div className="h-screen w-full flex items-center justify-center bg-[#fbfbff] dark:bg-gray-900">
      {/* Área decorativa */}
      {/* <aside
        className="hidden md:block flex-1 h-full w-full"
        aria-hidden="true"
      >
        <img
          src={ImgRoot}
          alt="Imagen decorativa"
          draggable="false"
          className="w-full h-full object-cover object-left"
        />
      </aside> */}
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
              />

              <FloatingLabelInput
                label="Contraseña"
                value={user.password}
                type="password"
                placeholder="••••••••"
                onChange={(e) => setUser({ ...user, password: e })}
                aria-describedby="password-help"
              />
            </fieldset>

            <Button
              isLoading={isPending}
              type="submit"
              className="flex items-center justify-center text-sm font-normal px-4 py-3 bg-indigo-500"
              disabled={!isError && isPending}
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
