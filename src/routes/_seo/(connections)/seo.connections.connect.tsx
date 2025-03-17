import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShoppingBag,
  Globe,
  Store,
  Settings,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Boxes,
  Workflow,
  Bot,
  Database,
} from "lucide-react";
import { GoBackButton } from "../../../components/ui/button-go-back";
import { Title } from "../../../components/ui/title";
import { Text } from "../../../components/ui/text";
import { InputText } from "../../../components/ui/input";
import { SaveButton } from "../../../components/ui/save-button";

export const Route = createFileRoute(
  "/_seo/(connections)/seo/connections/connect"
)({
  component: RouteComponent,
});

type AutomationType =
  | "product-sync"
  | "order-sync"
  | "inventory-sync"
  | "price-sync"
  | "category-sync";
type PlatformType = "vtex" | "wordpress" | "shopify" | "contentful";

type CmsConnection = {
  id: string;
  name: string;
  platform: PlatformType;
  automationType: AutomationType;
  status: "connected" | "error" | "disconnected" | "testing";
  lastSync: string;
  credentials: {
    apiKey?: string;
    apiSecret?: string;
    baseUrl?: string;
    customEndpoints?: {
      products?: string;
      categories?: string;
      orders?: string;
    };
  };
};

type ConnectionFormData = {
  name: string;
  platform: PlatformType;
  automationType: AutomationType;
  apiKey: string;
  apiSecret: string;
  baseUrl: string;
  customEndpoints: {
    products: string;
    categories: string;
    orders: string;
  };
};

function RouteComponent() {
  const [connections, setConnections] = useState<CmsConnection[]>([
    {
      id: "1",
      name: "Main Store Products",
      platform: "vtex",
      automationType: "product-sync",
      status: "connected",
      lastSync: "2025-03-13",
      credentials: {
        apiKey: "****",
        apiSecret: "****",
        baseUrl: "https://api.vtex.com",
      },
    },
    {
      id: "2",
      name: "Blog Content",
      platform: "wordpress",
      automationType: "category-sync",
      status: "error",
      lastSync: "2025-03-12",
      credentials: {
        apiKey: "****",
        baseUrl: "https://myblog.com/wp-json",
      },
    },
    {
      id: "3",
      name: "Inventory Sync",
      platform: "shopify",
      automationType: "inventory-sync",
      status: "connected",
      lastSync: "2025-03-13",
      credentials: {
        apiKey: "****",
        apiSecret: "****",
        baseUrl: "https://mystore.myshopify.com",
      },
    },
  ]);

  const [isCreating, setIsCreating] = useState(false);
  const [showAdvancedOptions, setShowAdvancedOptions] = useState(false);
  const [testingConnection, setTestingConnection] = useState(false);
  const [connectionFormData, setConnectionFormData] =
    useState<ConnectionFormData>({
      name: "",
      platform: "wordpress",
      automationType: "product-sync",
      apiKey: "",
      apiSecret: "",
      baseUrl: "",
      customEndpoints: {
        products: "",
        categories: "",
        orders: "",
      },
    });
  const navigate = useNavigate();

  const platforms: {
    id: PlatformType;
    name: string;
    description: string;
    icon: JSX.Element;
  }[] = [
    {
      id: "wordpress",
      name: "WordPress",
      description: "Connect to WordPress sites via REST API",
      icon: <Globe className="w-6 h-6" />,
    },
    {
      id: "shopify",
      name: "Shopify",
      description: "Integrate with Shopify e-commerce platform",
      icon: <Store className="w-6 h-6" />,
    },
    {
      id: "vtex",
      name: "VTEX",
      description: "Connect to VTEX commerce platform",
      icon: <ShoppingBag className="w-6 h-6" />,
    },
    {
      id: "contentful",
      name: "Contentful",
      description: "Integrate with Contentful headless CMS",
      icon: <Database className="w-6 h-6" />,
    },
  ];

  const automationTypes: {
    id: AutomationType;
    name: string;
    description: string;
    icon: JSX.Element;
  }[] = [
    {
      id: "product-sync",
      name: "Product Synchronization",
      description: "Sync product data between platforms",
      icon: <Boxes className="w-6 h-6" />,
    },
    {
      id: "order-sync",
      name: "Order Management",
      description: "Keep orders synchronized across systems",
      icon: <ShoppingBag className="w-6 h-6" />,
    },
    {
      id: "inventory-sync",
      name: "Inventory Control",
      description: "Real-time inventory synchronization",
      icon: <Bot className="w-6 h-6" />,
    },
    {
      id: "price-sync",
      name: "Price Updates",
      description: "Automatic price synchronization",
      icon: <Workflow className="w-6 h-6" />,
    },
    {
      id: "category-sync",
      name: "Category Management",
      description: "Keep categories in sync",
      icon: <Globe className="w-6 h-6" />,
    },
  ];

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
  //   // Simulate API call
  //   await new Promise((resolve) => setTimeout(resolve, 2000));
  //   setTestingConnection(false);
  // };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newConnection: CmsConnection = {
      id: Date.now().toString(),
      name: connectionFormData.name,
      platform: connectionFormData.platform,
      automationType: connectionFormData.automationType,
      status: "connected",
      lastSync: new Date().toISOString().split("T")[0],
      credentials: {
        apiKey: connectionFormData.apiKey,
        apiSecret: connectionFormData.apiSecret,
        baseUrl: connectionFormData.baseUrl,
        customEndpoints: connectionFormData.customEndpoints,
      },
    };
    setConnections([...connections, newConnection]);
    setIsCreating(false);
    setConnectionFormData({
      name: "",
      platform: "wordpress",
      automationType: "product-sync",
      apiKey: "",
      apiSecret: "",
      baseUrl: "",
      customEndpoints: {
        products: "",
        categories: "",
        orders: "",
      },
    });
  };

  const goBack = () => {
    navigate({ to: "/seo/connections" });
  };

  return (
    <div className="w-full p-6">
      <div className="flex items-center mb-8">
        <GoBackButton onClick={goBack} />
        <div>
          <Title>Nueva conexión</Title>
          <Text>Configura tu CMS integration and automation</Text>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
          <Title>Información Básica</Title>
          <div>
            <InputText
              label="Vendor"
              value={connectionFormData.name}
              onChange={(e) =>
                setConnectionFormData({
                  ...connectionFormData,
                  name: e.target.value,
                })
              }
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
          <Title>Choose Platform</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {platforms.map((platform) => (
              <label
                key={platform.id}
                className={`
              flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer
              ${
                connectionFormData.platform === platform.id
                  ? "border-purple-500 bg-purple-50"
                  : "border-gray-200 hover:border-gray-300"
              }
            `}
              >
                <input
                  type="radio"
                  name="platform"
                  value={platform.id}
                  checked={connectionFormData.platform === platform.id}
                  onChange={(e) =>
                    setConnectionFormData({
                      ...connectionFormData,
                      platform: e.target.value as PlatformType,
                    })
                  }
                  className="sr-only"
                />
                <div
                  className={`
              p-2 rounded-lg
              ${
                connectionFormData.platform === platform.id
                  ? "bg-purple-100 text-purple-600"
                  : "bg-gray-100 text-gray-500"
              }
            `}
                >
                  {platform.icon}
                </div>
                <div>
                  <div className="font-medium text-gray-900">
                    {platform.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {platform.description}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
          <Title>Choose Automation</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {automationTypes.map((type) => (
              <label
                key={type.id}
                className={`
              flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer
              ${
                connectionFormData.automationType === type.id
                  ? "border-purple-500 bg-purple-50"
                  : "border-gray-200 hover:border-gray-300"
              }
            `}
              >
                <input
                  type="radio"
                  name="automationType"
                  value={type.id}
                  checked={connectionFormData.automationType === type.id}
                  onChange={(e) =>
                    setConnectionFormData({
                      ...connectionFormData,
                      automationType: e.target.value as AutomationType,
                    })
                  }
                  className="sr-only"
                />
                <div
                  className={`
              p-2 rounded-lg
              ${
                connectionFormData.automationType === type.id
                  ? "bg-purple-100 text-purple-600"
                  : "bg-gray-100 text-gray-500"
              }
            `}
                >
                  {type.icon}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{type.name}</div>
                  <div className="text-sm text-gray-500">
                    {type.description}
                  </div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Connection Details */}
        <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
          <Title>Detalles de la conexión</Title>
          <div className="space-y-4">
            <div>
              <InputText
                required
                type="password"
                label="API Key"
                value={connectionFormData.apiKey}
                onChange={(e) =>
                  setConnectionFormData({
                    ...connectionFormData,
                    apiKey: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <InputText
                required
                type="password"
                label=" API Secret"
                value={connectionFormData.apiSecret}
                onChange={(e) =>
                  setConnectionFormData({
                    ...connectionFormData,
                    apiSecret: e.target.value,
                  })
                }
              />
            </div>
            <div>
              <InputText
                required
                type="password"
                label=" API Secret"
                value={connectionFormData.apiSecret}
                onChange={(e) =>
                  setConnectionFormData({
                    ...connectionFormData,
                    apiSecret: e.target.value,
                  })
                }
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <div className="space-x-3">
            <button
              type="button"
              onClick={() => setIsCreating(false)}
              className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
            >
              Cancel
            </button>
            <SaveButton />
          </div>
        </div>
      </form>
    </div>
  );
}
