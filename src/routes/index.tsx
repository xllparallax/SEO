import React from "react";
import BlurText from "../components/ui/blurText";
import { Navbar } from "../components/navbar";
import { useQuery } from "@tanstack/react-query";
import { userQueryOptions } from "../lib/api";
import { Bot, Search, ChevronRight } from "lucide-react";
import { createFileRoute, redirect } from "@tanstack/react-router";
import StarBorder from "../components/ui/startBorder";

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

const getServiceName = (name: string) => {
  switch (name.toLowerCase()) {
    case "seo":
      return "S E O";
    case "agents":
      return "A G E N T E S";
    default:
      return "Servicio";
  }
};

const getServiceIcon = (name: string) => {
  switch (name.toLowerCase()) {
    case "seo":
      return <Search />;
    case "agents":
      return <Bot />;
    default:
      return <Search />;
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
  return (
    <StarBorder
      as="button"
      className="shadow-sm cursor-pointer transition transform duration-300 ease-in-out hover:-translate-y-2 hover:shadow-md"
      color="orange"
      speed="5s"
    >
      {/* <div className="relative flex flex-col justify-between h-52 w-sm rounded-3xl"> */}
      <div className="flex items-center justify-between text-white rounded-full px-3 py-2 bg-gradient-to-r from-pink-500 to-orange-500">
        <span>{getServiceIcon(service.name)}</span>
        <ChevronRight />
      </div>
      <div className="flex flex-col items-start justify-center gap-3">
        <p className="text-md font-bold text-gray-700">
          {getServiceName(service.name)}
        </p>
        <span className="text-sm text-gray-400 line-clamp-2">
          {service.description ||
            "Sin descripción Sin descripción Sin descripción Sin descripción Sin descripción Sin descripción Sin descripción"}
        </span>
      </div>
      {/* </div> */}
    </StarBorder>
  );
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
              main: "text-gray-700",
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
      <div className="flex flex-row items-center justify-center gap-7 px-5">
        {data?.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};
