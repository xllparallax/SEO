import React from "react";
import BlurText from "../components/ui/blur-text";
import { Navbar } from "../components/navbar";
import { useQuery } from "@tanstack/react-query";
import { userQueryOptions } from "../lib/api";
import {
  Bot,
  Search,
  ChevronRight,
  ShoppingCart,
  CheckCircle,
  PlayCircle,
} from "lucide-react";
import { createFileRoute, redirect, useNavigate } from "@tanstack/react-router";

interface Service {
  id: string;
  name: string;
  description: string | null;
}

export const Route = createFileRoute("/")({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;
    try {
      await queryClient.fetchQuery(userQueryOptions);
    } catch (error) {
      throw redirect({ to: "/login" });
    }
  },
});

const getServiceData = (name: string) => {
  switch (name.toLowerCase()) {
    case "seo":
      return {
        title: "SEO",
        icon: <Search />,
        description:
          "Optimiza tu contenido y mejora el posicionamiento de tu negocio en los buscadores con inteligencia artificial.",
      };
    case "restaurants":
      return {
        title: "Restaurantes",
        icon: <Bot />,
        description:
          "Automatiza la interacción con clientes con asistentes virtuales que responden en tiempo real.",
      };
    case "pricing":
      return {
        title: "PRICING",
        icon: <ShoppingCart />,
        description:
          "Descubre estrategias de precios inteligentes para maximizar tus ingresos y atraer más clientes.",
      };
    default: {
      return {
        title: "PRICING",
        icon: <ShoppingCart />,
        description:
          "Descubre estrategias de precios inteligentes para maximizar tus ingresos y atraer más clientes.",
      };
    }
  }
};

function RouteComponent() {
  return (
    <div className="h-screen w-full flex flex-col items-center">
      <Navbar />
      <Home />
    </div>
  );
}

const fetchServices = async () => {
  const response = await fetch("http://localhost:3000/services", {
    credentials: "include",
  });
  if (!response.ok) throw new Error("Error al cargar las automatizaciones");
  return response.json();
};

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const navigate = useNavigate();
  const { title, description, icon } = getServiceData(service.name);

  return (
    <div
      onClick={() => navigate({ to: `/${service.name.toLowerCase()}` })}
      className="relative w-80 p-6 bg-white/80 backdrop-blur-lg border border-gray-200 shadow-lg rounded-2xl cursor-pointer transition transform duration-300 hover:scale-105 hover:shadow-xl hover:border-pink-400"
    >
      <div className="absolute top-3 right-3 text-gray-600">{icon}</div>
      <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      <p className="text-sm text-gray-600 mt-2">{description}</p>
      <div className="flex justify-end mt-4">
        <button className="flex items-center text-pink-600 font-semibold">
          Explorar <ChevronRight className="ml-2" />
        </button>
      </div>
    </div>
  );
};

const Home: React.FC = () => {
  return (
    <div className="relative max-w-7xl min-h-screen flex flex-col items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-10">
        <BlurText
          text="N E B U L A"
          extraText="I A"
          delay={150}
          animateBy="words"
          direction="top"
          textColors={{
            main: "text-gray-700",
            extraGradient: "bg-gradient-to-r from-pink-500 to-orange-500",
          }}
          className="text-6xl font-bold"
        />

        <ListServices />
      </div>
    </div>
  );
};

// ✅ Onboarding para nuevos usuarios
const OnboardingSteps = () => (
  <div className="w-full max-w-4xl p-6 bg-white shadow-md rounded-xl border border-gray-200 text-center">
    <h3 className="text-xl font-bold text-gray-800">
      🚀 ¡Empieza con Nebula IA en 3 pasos!
    </h3>
    <div className="flex flex-col md:flex-row justify-around items-center mt-4 gap-4">
      <Step
        icon={<CheckCircle className="text-green-500 w-8 h-8" />}
        title="Completa tu perfil"
      />
      <Step
        icon={<PlayCircle className="text-blue-500 w-8 h-8" />}
        title="Explora nuestros servicios"
      />
      <Step
        icon={<Search className="text-purple-500 w-8 h-8" />}
        title="Activa tu primera automatización"
      />
    </div>
  </div>
);

// ✅ Componente de paso en el onboarding
const Step: React.FC<{ icon: JSX.Element; title: string }> = ({
  icon,
  title,
}) => (
  <div className="flex items-center gap-3">
    {icon}
    <p className="text-sm text-gray-700">{title}</p>
  </div>
);

// ✅ Lista de Servicios Mejorada
const ListServices: React.FC = () => {
  const { data, error, isLoading } = useQuery<Service[]>({
    queryKey: ["services"],
    queryFn: fetchServices,
  });

  if (isLoading) return <div className="p-6 text-center">Cargando...</div>;
  if (error)
    return (
      <div className="p-6 text-center text-red-500">
        Error al cargar los servicios.
      </div>
    );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 px-5">
      {data?.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};
