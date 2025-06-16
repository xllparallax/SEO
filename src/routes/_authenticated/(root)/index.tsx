import { useAuth } from "../../../context/auth";
import { Section } from "../../../components/ui/section";
import { useTranslation } from "react-i18next";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Search, ShoppingBag, ChevronRight, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/_authenticated/(root)/")({
  component: App,
});

export function TimeDisplay() {
  const { t } = useTranslation();

  const formatDate = () => {
    const date = new Date();

    const days = t("common:dashboard.weekdays.short", {
      returnObjects: true,
    }) as string[];
    const months = t("common:dashboard.months.long", {
      returnObjects: true,
    }) as string[];

    const dayName = days[date.getDay()];
    const monthName = months[date.getMonth()];
    const dayNumber = date.getDate();

    return `${dayName}, ${monthName} ${dayNumber}`;
  };

  return (
    <span className="text-xs font-semibold text-neutral-700 dark:text-gray-200">
      {formatDate()}
    </span>
  );
}

export function ServicesCards() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const services = [
    {
      id: "seo",
      name: t("common:dashboard.services.seo.name"),
      description: t("common:dashboard.services.seo.description"),
      icon: <Search className="w-6 h-6" />,
      gradient: "from-purple-200 to-purple-400",
      iconColor: "text-white dark:text-gray-900",
      path: "/seo",
      colorArrow: "text-blue-400",
    },
    {
      id: "agents",
      name: t("common:dashboard.services.agents.name"),
      description: t("common:dashboard.services.agents.description"),
      icon: <MessageCircle className="w-6 h-6" />,
      gradient: "from-blue-200 to-blue-400",
      iconColor: "text-white dark:text-gray-900",
      path: "/agents",
      colorArrow: "text-purple-400",
    },
    {
      id: "retail",
      name: t("common:dashboard.services.retail.name"),
      description: t("common:dashboard.services.retail.description"),
      icon: <ShoppingBag className="w-6 h-6" />,
      gradient: "from-green-200 to-green-400",
      iconColor: "text-white dark:text-gray-900",
      path: "/retail",
      colorArrow: "text-green-400",
    },
  ];

  return (
    <div className="flex flex-wrap items-center gap-7 w-full">
      {services.map((service) => (
        <div
          key={service.id}
          onClick={() => navigate({ to: service.path })}
          className="flex flex-col items-center h-auto w-full sm:w-72 border border-gray-200 dark:border-gray-700 rounded-2xl cursor-pointer bg-white overflow-hidden hover:scale-105 transition-all duration-150"
        >
          <div
            className={`flex items-center justify-center h-42 w-full bg-gradient-to-br ${service.gradient} ${service.iconColor}`}
          >
            {service.icon}
          </div>
          <div className="flex flex-col gap-4 md:gap-2 w-full p-5 dark:bg-gray-800">
            <h2 className="text-sm font-semibold text-neutral-700 dark:text-gray-200">
              {service.name}
            </h2>
            <p className="text-sm md:text-xs text-neutral-600 dark:text-gray-200">
              {service.description}
            </p>
            <div className="flex items-center justify-end">
              <ChevronRight className={`${service.colorArrow}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function App() {
  const { data } = useAuth();
  const { t } = useTranslation();

  return (
    <Section>
      <header className="flex flex-col w-full items-start md:mt-6 gap-4 md:gap-8">
        <TimeDisplay />
        <div className="flex flex-col">
          <p className="font-semibold text-2xl md:text-3xl dark:text-white">
            {t("common:dashboard.greeting", { name: data?.user?.name })}
          </p>
          <p className="flex items-end gap-7 font-semibold text-2xl md:text-3xl">
            <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              {t("common:dashboard.subtitle")}
            </span>
          </p>
        </div>
      </header>
      <div className="mt-5 flex w-full">
        <ServicesCards />
      </div>
    </Section>
  );
}
