import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  Globe,
  ShoppingBag,
  Database,
  Box,
  RefreshCw,
  Layers,
  Gauge,
  Tag as PriceTag,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { InputText } from "../../../components/ui/input";
import { Title } from "../../../components/ui/title";
import { Text } from "../../../components/ui/text";
import { SaveButton } from "../../../components/ui/save-button";
import { GoBackButton } from "../../../components/ui/button-go-back";

export const Route = createFileRoute(
  "/_seo/(connections)/seo/connections/connect"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const [selectedAutomation, setSelectedAutomation] = useState<string | null>(
    null
  );
  const [selectedCMS, setSelectedCMS] = useState<string | null>(null);
  const navigate = useNavigate();

  const { data: automations } = useQuery({
    queryKey: ["automations"],
    queryFn: async () => {
      const response = await fetch(
        "http://localhost:3000/automations/all-cms-integrations"
      );
      const automations = await response.json();

      return automations[0].automations;
    },
  });

  const getAutomationIcon = (name: string) => {
    switch (name) {
      case "Product Synchronization":
        return RefreshCw;
      case "Inventory Control":
        return Gauge;
      case "Price Updates":
        return PriceTag;
      case "Category Management":
        return Layers;
      default:
        return Box;
    }
  };

  const getCMSIcon = (name: string) => {
    switch (name) {
      case "WordPress":
        return Globe;
      case "Shopify":
        return ShoppingBag;
      case "Contentful":
        return Database;
      default:
        return Box;
    }
  };

  const getCompatibleCMS = (automationId: string) => {
    return automations.filter(
      (automatation) => automatation.id === automationId
    )[0].cmsIntegrations;
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200">
          <div className="flex p-3">
            <GoBackButton
              onClick={() => {
                navigate({ to: "/seo/connections" });
              }}
            />
            <div className="flex items-center space-x-4">
              <div>
                <Title>Nueva conexión</Title>
                <Text>Configura tu automatización y CMS</Text>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
              <Title>Seleccionar Automatización</Title>
              <div className="grid md:grid-cols-2 gap-4">
                {automations?.map((automation) => {
                  const Icon = getAutomationIcon(automation.name);
                  return (
                    <button
                      key={automation.id}
                      onClick={() => {
                        setSelectedAutomation(automation.id);
                        getCompatibleCMS(automation.id);
                      }}
                      className={`flex cursor-pointer items-start p-4 border-2 rounded-lg transition-colors ${
                        selectedAutomation === automation.id
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-gray-200 hover:border-indigo-500"
                      }`}
                    >
                      <div
                        className={`flex-shrink-0 p-2 rounded-lg ${
                          selectedAutomation === automation.id
                            ? "bg-indigo-100"
                            : "bg-gray-100"
                        }`}
                      >
                        <Icon
                          className={`w-6 h-6 ${
                            selectedAutomation === automation.id
                              ? "text-indigo-600"
                              : "text-gray-600"
                          }`}
                        />
                      </div>
                      <div className="ml-4 text-left">
                        <Title level="h3">{automation.name}</Title>
                        <Text>{automation.description}</Text>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedAutomation && (
              <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
                <Title>Seleccionar CMS Compatible</Title>
                <div className="grid md:grid-cols-2 gap-4">
                  {getCompatibleCMS(selectedAutomation).map((cms) => {
                    const Icon = getCMSIcon(cms.name);
                    return (
                      <button
                        key={cms.id}
                        onClick={() => setSelectedCMS(cms.cmsId)}
                        className={`flex cursor-pointer items-start p-4 border-2 rounded-lg transition-colors ${
                          selectedCMS === cms.cmsId
                            ? "border-indigo-500 bg-indigo-50"
                            : "border-gray-200 hover:border-indigo-500"
                        }`}
                      >
                        <div
                          className={`flex-shrink-0 p-2 rounded-lg ${
                            selectedCMS === cms.cmsId
                              ? "bg-indigo-100"
                              : "bg-gray-100"
                          }`}
                        >
                          <Icon
                            className={`w-6 h-6 ${
                              selectedCMS === cms.cmsId
                                ? "text-indigo-600"
                                : "text-gray-600"
                            }`}
                          />
                        </div>
                        <div className="ml-4 text-left">
                          <Title>{cms.cmsName}</Title>
                          <Text>Conectar con {cms.cmsName}</Text>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {selectedAutomation && selectedCMS && (
              <div className="bg-white rounded-lg shadow-sm p-6">
                <Title>Detalles de la conexión</Title>
                <div className="space-y-4 ">
                  <InputText label="Vendor" name="apiKey" />
                  <div>
                    <InputText label="API Key" name="apiKey" />
                  </div>
                  <div>
                    <InputText label="API Secret" name="apiSecret" />
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-end space-x-4">
              <button
                className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                onClick={() => {
                  setSelectedAutomation(null);
                  setSelectedCMS(null);
                }}
              >
                Cancelar
              </button>
              <SaveButton />
              {/* <button
                className={`px-4 py-2 rounded-md text-white ${
                  selectedAutomation && selectedCMS
                    ? "bg-indigo-600 hover:bg-indigo-700"
                    : "bg-gray-400 cursor-not-allowed"
                }`}
                disabled={!selectedAutomation || !selectedCMS}
              >
                Continuar
              </button> */}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
