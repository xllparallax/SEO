import { Banner } from "../../../../../components/ui/banner";
import { Section } from "../../../../../components/ui/section";
import { StatsCard } from "../../../../../components/ui/stats-card";
import { PlatformCard } from "./-components/plat-form-card";
import { useTranslation } from "react-i18next";
import { PlatformDetails } from "./-components/plat-form-details";
import { createFileRoute } from "@tanstack/react-router";
import { AppWindow, Power } from "lucide-react";
import { useState, MouseEvent } from "react";
import useSync from "./-hooks/useSync";
import LoadingIntegrationCard from "./-components/LoadingIntegrationCard";
import EmptyIntegrations from "./-components/EmptyIntegrations";

export const Route = createFileRoute("/_authenticated/seo/content/sync/")({
  component: RouteComponent,
});

interface ConfigProperty {
  type: string;
}

interface ConfigSchema {
  type: string;
  required: string[];
  properties: Record<string, ConfigProperty>;
}

export interface Platform {
  id: string;
  platform: string;
  name: string;
  description: string;
  configSchema: ConfigSchema;
  createdAt: string;
  updatedAt: string;
}

const data: Platform[] = [
  {
    id: "8884fa99-e641-4e5c-9699-9c7f55192105",
    platform: "vtex",
    name: "VTEX",
    description: "Integración con VTEX",
    configSchema: {
      type: "object",
      required: ["accountName", "appKey", "appToken"],
      properties: {
        appKey: {
          type: "string",
        },
        appToken: {
          type: "string",
        },
        accountName: {
          type: "string",
        },
      },
    },
    createdAt: "2025-06-18T14:34:50.845Z",
    updatedAt: "2025-06-18T14:34:50.845Z",
  },
  {
    id: "7774fa99-e641-4e5c-9699-9c7f55192106",
    platform: "wordpress",
    name: "Wordpress",
    description: "Integración con Wordpress",
    configSchema: {
      type: "object",
      required: ["siteUrl", "apiKey", "apiSecret"],
      properties: {
        apiKey: {
          type: "string",
        },
        apiSecret: {
          type: "string",
        },
        shopName: {
          type: "string",
        },
      },
    },
    createdAt: "2025-06-18T15:20:30.123Z",
    updatedAt: "2025-06-18T15:20:30.123Z",
  },
];

function RouteComponent(): JSX.Element {
  const { t } = useTranslation();
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
    null
  );

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>): void => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const circle = card.querySelector(".hover-circle") as HTMLElement;
    if (circle) {
      circle.style.left = `${x}px`;
      circle.style.top = `${y}px`;
      circle.style.opacity = "1";
    }
  };

  const handleMouseLeave = (e: MouseEvent<HTMLDivElement>): void => {
    const circle = e.currentTarget.querySelector(
      ".hover-circle"
    ) as HTMLElement;
    if (circle) {
      circle.style.opacity = "0";
    }
  };

  const { integrations, isFetching } = useSync();

  return (
    <Section>
      <Banner
        title={t("seo:sync.banner.title")}
        description={t("seo:sync.banner.description")}
        bgBlur="blue"
        aria-label={t("seo:sync.banner.title")}
      />
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-auto w-full">
        <StatsCard
          title={t("seo:sync.stats.totalPlatforms")}
          value={data.length}
          icon={
            <AppWindow
              size={18}
              className="text-purple-500 dark:text-purple-100"
            />
          }
          bgColor="bg-purple-50 dark:bg-purple-500"
          isLoading={false}
        />
        <StatsCard
          title={t("seo:sync.stats.activePlatforms")}
          value={data.length}
          icon={
            <Power size={18} className="text-green-500 dark:text-green-100" />
          }
          bgColor="bg-green-50 dark:bg-green-500"
          isLoading={false}
        />
      </div>
      <div className="flex items-start justify-center h-auto w-full gap-4">
        <div className="flex-1 flex flex-col gap-5 p-4 min-h-96 h-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-100 dark:border-gray-700 rounded-lg">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold dark:text-white">
              {t("seo:sync.platforms.title")}
            </p>
          </div>
          <div className="flex flex-col w-full gap-2">
            {isFetching ? (
              Array.from({ length: 3 }, (_, index) => index).map((item) => (
                <LoadingIntegrationCard key={item} />
              ))
            ) : integrations.length > 0 ? (
              data?.map((platform: Platform) => (
                <PlatformCard
                  key={platform.id}
                  platform={platform}
                  isSelected={selectedPlatform?.id === platform.id}
                  onClick={() => setSelectedPlatform(platform)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                />
              ))
            ) : (
              <EmptyIntegrations />
            )}
          </div>
        </div>
        <div className="flex-[2] flex items-center justify-center min-h-96 h-auto bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-100 dark:border-gray-700 rounded-lg p-4">
          <PlatformDetails platform={selectedPlatform} />
        </div>
      </div>
    </Section>
  );
}
