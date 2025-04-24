import { createFileRoute, useSearch } from "@tanstack/react-router";

export const Route = createFileRoute("/error/")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>) => {
    return {
      reason: search.reason as string,
    };
  },
});

function RouteComponent() {
  const filters = useSearch({
    from: "/error/",
  });

  return <>{filters.reason === "not_invited" && <UnauthorizedAccessView />}</>;
}

import React from "react";
import { Star, Users, Calendar, ExternalLink } from "lucide-react";
import { Link } from "../../components/ui/link";

const UnauthorizedAccessView: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex flex-col">
      {/* Header */}
      <div className="py-6 px-8 flex items-center justify-between bg-indigo-900 text-white">
        <div className="flex items-center">
          <Star className="w-6 h-6 text-purple-300" />
          <span className="ml-2 text-xl font-bold">Nebula</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-br from-indigo-900 via-purple-900 to-indigo-800 text-white text-center relative overflow-hidden">
        {/* Background Star Animation */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-10 left-10 w-4 h-4 rounded-full bg-purple-300 animate-pulse"></div>
          <div className="absolute top-20 right-20 w-3 h-3 rounded-full bg-blue-300 animate-pulse delay-300"></div>
          <div className="absolute bottom-10 left-1/4 w-2 h-2 rounded-full bg-teal-300 animate-pulse delay-500"></div>
          <div className="absolute bottom-20 right-1/4 w-5 h-5 rounded-full bg-indigo-300 animate-pulse delay-700"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-lg">
          <div className="mb-6 bg-purple-800 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto">
            <Users className="w-10 h-10 text-purple-200" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Acceso Restringido
          </h1>

          <p className="text-xl md:text-2xl font-light mb-6">
            Esta área está disponible solo por invitación
          </p>

          <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg mb-8">
            <p className="text-white/90 mb-4">
              Para acceder a Nebula necesitas una invitación formal de un
              administrador o miembro actual del equipo. Únicamente los usuarios
              autorizados pueden ingresar a nuestra plataforma.
            </p>
            <p className="text-white/90">
              Si crees que deberías tener acceso o estás interesado en conocer
              más sobre nuestras soluciones, contáctanos.
            </p>
          </div>

          <div className="space-y-4">
            <a
              href="#"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Solicitar una demostración
            </a>

            <Link
              to="/"
              className="inline-flex items-center justify-center w-full sm:w-auto px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white font-medium rounded-lg transition-all duration-300"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Visitar nuestro sitio web
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 px-8 py-6 text-center text-gray-500 text-sm">
        <p className="mb-2">© 2025 Nebula. Todos los derechos reservados.</p>
        <div className="flex justify-center space-x-4">
          <a href="#" className="hover:text-indigo-600 transition-colors">
            Política de Privacidad
          </a>
          <a href="#" className="hover:text-indigo-600 transition-colors">
            Términos de Servicio
          </a>
          <a href="#" className="hover:text-indigo-600 transition-colors">
            Contacto
          </a>
        </div>
      </div>
    </div>
  );
};
