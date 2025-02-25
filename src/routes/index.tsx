import React from "react";
import BlurText from "../components/ui/blurText";
import { Navbar } from "../components/navbar";
import { useQuery } from "@tanstack/react-query";
import { Bot, Search } from "lucide-react";
import { userQueryOptions } from "../lib/api";
import { createFileRoute, redirect } from "@tanstack/react-router";

interface Service {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

interface ServiceCardProps {
  service: Service;
}

export const Route = createFileRoute("/")({
  component: RouteComponent,
  beforeLoad: async ({ context }) => {
    const queryClient = context.queryClient;

    try {
      await queryClient.fetchQuery(userQueryOptions);
    } catch (error) {
      throw redirect({
        to: "/login",
      });
    }
  },
});

const getServiceIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case "seo":
      return <Search className="text-blue-500 text-3xl" />;
    case "agents":
      return <Bot className="text-green-500 text-3xl" />;
    default:
      return <Search className="text-gray-500 text-3xl" />;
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

const ServiceCard: React.FC<ServiceCardProps> = ({ service }) => {
  // const letters = service.name.toUpperCase().split("");

  return <div className="max-w-sm border-2"></div>;
};

const Home: React.FC = () => {
  return (
    <div className="relative max-w-7xl h-screen flex items-center justify-center overflow-hidden">
      <div className="flex flex-col items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-20">
          <BlurText
            text="N E B U L A"
            extraText="I A"
            delay={150}
            animateBy="words"
            direction="top"
            textColors={{
              main: "text-gray-600",
              extraGradient: "bg-gradient-to-r from-pink-500 to-orange-500",
            }}
            className="text-6xl font-bold"
          />
          <ListServices />
        </div>
      </div>
    </div>
  );
};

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
    <div className="flex flex-col items-start justify-center w-full">
      <p className="text-xl font-bold text-gray-600">Servicios:</p>
      {data?.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </div>
  );
};
