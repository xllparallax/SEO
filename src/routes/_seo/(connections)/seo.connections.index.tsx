import { createFileRoute } from "@tanstack/react-router";
// import { useState } from "react";
import {
  ShoppingBag,
  Globe,
  CheckCircle2,
  Database,
  Plus,
  RefreshCw,
  Gauge,
  Layers,
  Box,
  Tag as PriceTag,
  XCircle,
} from "lucide-react";
import { Button } from "../../../components/ui/button";
import { Title } from "../../../components/ui/title";
import { Text } from "../../../components/ui/text";
import { DataTable } from "../../../components/ui/data-table";
import { DeleteButton, EditButton } from "../../../components/ui/actions";

export const Route = createFileRoute("/_seo/(connections)/seo/connections/")({
  component: App,
});

// type AutomationType =
//   | "product-sync"
//   | "order-sync"
//   | "inventory-sync"
//   | "price-sync"
//   | "category-sync";

// type PlatformType = "vtex" | "wordpress" | "shopify" | "contentful";

// type CmsConnection = {
//   id: string;
//   name: string;
//   platform: PlatformType;
//   automationType: AutomationType;
//   status: "connected" | "error" | "disconnected" | "testing";
//   lastSync: string;
//   credentials: {
//     apiKey?: string;
//     apiSecret?: string;
//     baseUrl?: string;
//     customEndpoints?: {
//       products?: string;
//       categories?: string;
//       orders?: string;
//     };
//   };
// };

// type ConnectionFormData = {
//   name: string;
//   platform: PlatformType;
//   automationType: AutomationType;
//   apiKey: string;
//   apiSecret: string;
//   baseUrl: string;
//   customEndpoints: {
//     products: string;
//     categories: string;
//     orders: string;
//   };
// };

// Types based on the database schema
type Automation = {
  id: string;
  name: string;
  description: string;
  serviceId: string;
};

type CMS = {
  id: string;
  name: string;
};

type Connection = {
  id: string;
  automationId: string;
  cmsId: string;
  status: "active" | "inactive";
  apiKey: string;
  apiSecret: string;
  createdAt: string;
  lastSync?: string;
};

function App() {
  // const [connections, setConnections] = useState<CmsConnection[]>([
  //   {
  //     id: "1",
  //     name: "Main Store Products",
  //     platform: "vtex",
  //     automationType: "product-sync",
  //     status: "connected",
  //     lastSync: "2025-03-13",
  //     credentials: {
  //       apiKey: "****",
  //       apiSecret: "****",
  //       baseUrl: "https://api.vtex.com",
  //     },
  //   },
  //   {
  //     id: "2",
  //     name: "Blog Content",
  //     platform: "wordpress",
  //     automationType: "category-sync",
  //     status: "error",
  //     lastSync: "2025-03-12",
  //     credentials: {
  //       apiKey: "****",
  //       baseUrl: "https://myblog.com/wp-json",
  //     },
  //   },
  //   {
  //     id: "3",
  //     name: "Inventory Sync",
  //     platform: "shopify",
  //     automationType: "inventory-sync",
  //     status: "connected",
  //     lastSync: "2025-03-13",
  //     credentials: {
  //       apiKey: "****",
  //       apiSecret: "****",
  //       baseUrl: "https://mystore.myshopify.com",
  //     },
  //   },
  // ]);

  // const [isCreating, setIsCreating] = useState(false);
  // const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  // const [testingConnection, setTestingConnection] = useState(false);
  // const [connectionFormData, setConnectionFormData] =
  //   useState<ConnectionFormData>({
  //     name: "",
  //     platform: "wordpress",
  //     automationType: "product-sync",
  //     apiKey: "",
  //     apiSecret: "",
  //     baseUrl: "",
  //     customEndpoints: {
  //       products: "",
  //       categories: "",
  //       orders: "",
  //     },
  //   });

  // Simulated data - In a real app, this would come from your API
  const automations: Automation[] = [
    {
      id: "1",
      serviceId: "service1",
      name: "Product Synchronization",
      description: "Sync product data between platforms",
    },
    {
      id: "2",
      serviceId: "service1",
      name: "Inventory Control",
      description: "Real-time inventory synchronization",
    },
    {
      id: "3",
      serviceId: "service2",
      name: "Price Updates",
      description: "Automatic price synchronization",
    },
    {
      id: "4",
      serviceId: "service2",
      name: "Category Management",
      description: "Keep categories in sync",
    },
  ];

  // Simulated connections data
  const connections: Connection[] = [
    {
      id: "1",
      automationId: "1",
      cmsId: "cms1",
      status: "active",
      apiKey: "********",
      apiSecret: "********",
      createdAt: "2024-03-15",
      lastSync: "2024-03-20 14:30",
    },
    {
      id: "2",
      automationId: "2",
      cmsId: "cms2",
      status: "inactive",
      apiKey: "********",
      apiSecret: "********",
      createdAt: "2024-03-10",
    },
  ];

  // const automationCmsIntegrations: Record<string, string[]> = {
  //   "1": ["cms1", "cms2", "cms3"],
  //   "2": ["cms1", "cms2"],
  //   "3": ["cms2", "cms3"],
  //   "4": ["cms1", "cms3"],
  // };

  const cmsList: CMS[] = [
    { id: "cms1", name: "WordPress" },
    { id: "cms2", name: "Shopify" },
    { id: "cms3", name: "Contentful" },
  ];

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

  // const getCompatibleCMS = (automationId: string) => {
  //   const compatibleCMSIds = automationCmsIntegrations[automationId] || [];
  //   return cmsList.filter((cms) => compatibleCMSIds.includes(cms.id));
  // };

  const getAutomationById = (id: string) => {
    return automations.find((automation) => automation.id === id);
  };

  const getCMSById = (id: string) => {
    return cmsList.find((cms) => cms.id === id);
  };

  // const platforms: {
  //   id: PlatformType;
  //   name: string;
  //   description: string;
  //   icon: JSX.Element;
  // }[] = [
  //   {
  //     id: "wordpress",
  //     name: "WordPress",
  //     description: "Connect to WordPress sites via REST API",
  //     icon: <Globe className="w-6 h-6" />,
  //   },
  //   {
  //     id: "shopify",
  //     name: "Shopify",
  //     description: "Integrate with Shopify e-commerce platform",
  //     icon: <Store className="w-6 h-6" />,
  //   },
  //   {
  //     id: "vtex",
  //     name: "VTEX",
  //     description: "Connect to VTEX commerce platform",
  //     icon: <ShoppingBag className="w-6 h-6" />,
  //   },
  //   {
  //     id: "contentful",
  //     name: "Contentful",
  //     description: "Integrate with Contentful headless CMS",
  //     icon: <Database className="w-6 h-6" />,
  //   },
  // ];

  // const automationTypes: {
  //   id: AutomationType;
  //   name: string;
  //   description: string;
  //   icon: JSX.Element;
  // }[] = [
  //   {
  //     id: "product-sync",
  //     name: "Product Synchronization",
  //     description: "Sync product data between platforms",
  //     icon: <Boxes className="w-6 h-6" />,
  //   },
  //   {
  //     id: "order-sync",
  //     name: "Order Management",
  //     description: "Keep orders synchronized across systems",
  //     icon: <ShoppingBag className="w-6 h-6" />,
  //   },
  //   {
  //     id: "inventory-sync",
  //     name: "Inventory Control",
  //     description: "Real-time inventory synchronization",
  //     icon: <Bot className="w-6 h-6" />,
  //   },
  //   {
  //     id: "price-sync",
  //     name: "Price Updates",
  //     description: "Automatic price synchronization",
  //     icon: <Workflow className="w-6 h-6" />,
  //   },
  //   {
  //     id: "category-sync",
  //     name: "Category Management",
  //     description: "Keep categories in sync",
  //     icon: <Globe className="w-6 h-6" />,
  //   },
  // ];

  // const getPlatformIcon = (platform: string) => {
  //   switch (platform) {
  //     case "vtex":
  //       return <ShoppingBag className="w-5 h-5" />;
  //     case "wordpress":
  //       return <Globe className="w-5 h-5" />;
  //     case "shopify":
  //       return <Store className="w-5 h-5" />;
  //     case "contentful":
  //       return <Database className="w-5 h-5" />;
  //     default:
  //       return <Settings className="w-5 h-5" />;
  //   }
  // };

  // const getStatusIcon = (status: string) => {
  //   switch (status) {
  //     case "connected":
  //       return <CheckCircle2 className="w-4 h-4" />;
  //     case "error":
  //       return <AlertCircle className="w-4 h-4" />;
  //     case "testing":
  //       return <Loader2 className="w-4 h-4 animate-spin" />;
  //     default:
  //       return <AlertCircle className="w-4 h-4" />;
  //   }
  // };

  // const getStatusColor = (status: string) => {
  //   switch (status) {
  //     case "connected":
  //       return "bg-green-100 text-green-800";
  //     case "testing":
  //       return "bg-blue-100 text-blue-800";
  //     case "error":
  //       return "bg-red-100 text-red-800";
  //     default:
  //       return "bg-gray-100 text-gray-800";
  //   }
  // };

  // const handleTestConnection = async () => {
  //   setTestingConnection(true);
  //   await new Promise((resolve) => setTimeout(resolve, 2000));
  //   setTestingConnection(false);
  // };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   const newConnection: CmsConnection = {
  //     id: Date.now().toString(),
  //     name: connectionFormData.name,
  //     platform: connectionFormData.platform,
  //     automationType: connectionFormData.automationType,
  //     status: "connected",
  //     lastSync: new Date().toISOString().split("T")[0],
  //     credentials: {
  //       apiKey: connectionFormData.apiKey,
  //       apiSecret: connectionFormData.apiSecret,
  //       baseUrl: connectionFormData.baseUrl,
  //       customEndpoints: connectionFormData.customEndpoints,
  //     },
  //   };
  //   setConnections([...connections, newConnection]);
  //   setIsCreating(false);
  //   setConnectionFormData({
  //     name: "",
  //     platform: "wordpress",
  //     automationType: "product-sync",
  //     apiKey: "",
  //     apiSecret: "",
  //     baseUrl: "",
  //     customEndpoints: {
  //       products: "",
  //       categories: "",
  //       orders: "",
  //     },
  //   });
  // };

  return (
    <div className="w-full p-6">
      <div className="flex  justify-between items-center mb-8">
        <div>
          <Title>Conexiones Activas</Title>
          <Text>Administra tus conexiones activas</Text>
        </div>
        <Button
          icon={<Plus size={16} />}
          as="link"
          to="/seo/connections/connect"
        >
          Conexión
        </Button>
      </div>

      <div className="bg-white rounded-lg shadow-sm">
        <DataTable
          data={connections}
          columns={[
            {
              key: "automationId",
              header: "Automatización",
              render: (item) => {
                const automation = getAutomationById(item.automationId);
                const AutomationIcon = automation
                  ? getAutomationIcon(automation.name)
                  : Box;
                return (
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-gray-100 rounded-lg">
                      <AutomationIcon className="h-6 w-6 text-gray-600" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {automation?.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {automation?.description}
                      </div>
                    </div>
                  </div>
                );
              },
            },
            {
              key: "cmsId",
              header: "CMS",
              render: (item) => {
                const cms = getCMSById(item.cmsId);
                const CMSIcon = cms ? getCMSIcon(cms.name) : Box;

                return (
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-gray-100 rounded-lg">
                      <CMSIcon className="h-6 w-6 text-gray-600" />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {cms?.name}
                      </div>
                    </div>
                  </div>
                );
              },
            },
            {
              key: "status",
              header: "Estado",
              render: (item) => (
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    item.status === "active"
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {item.status === "active" ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      Activo
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 mr-1" />
                      Inactivo
                    </>
                  )}
                </span>
              ),
            },
            {
              key: "lastSync",
              header: "Última Sincronización",
              render: (item) => <> {item.lastSync || "No sincronizado"}</>,
            },
          ]}
          actions={() => (
            <div className="flex justify-end space-x-2">
              <EditButton />
              <DeleteButton />
            </div>
          )}
        />
      </div>
    </div>
  );
}
