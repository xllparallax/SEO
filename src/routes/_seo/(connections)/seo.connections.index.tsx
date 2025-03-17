import { createFileRoute } from "@tanstack/react-router";
import React, { useState } from "react";
import {
  ShoppingBag,
  Globe,
  Store,
  Settings,
  PlusCircle,
  Eye,
  Pencil,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ArrowLeft,
  Boxes,
  Workflow,
  Bot,
  Database,
} from "lucide-react";
import { DataTable } from "../../../components/ui/data-table";
import {
  DeleteButton,
  EditButton,
  ViewButton,
} from "../../../components/ui/actions";
import { Button } from "../../../components/ui/button";
import { Title } from "../../../components/ui/title";
import { Text } from "../../../components/ui/text";

export const Route = createFileRoute("/_seo/(connections)/seo/connections/")({
  component: App,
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

function App() {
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

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "vtex":
        return <ShoppingBag className="w-5 h-5" />;
      case "wordpress":
        return <Globe className="w-5 h-5" />;
      case "shopify":
        return <Store className="w-5 h-5" />;
      case "contentful":
        return <Database className="w-5 h-5" />;
      default:
        return <Settings className="w-5 h-5" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "connected":
        return <CheckCircle2 className="w-4 h-4" />;
      case "error":
        return <AlertCircle className="w-4 h-4" />;
      case "testing":
        return <Loader2 className="w-4 h-4 animate-spin" />;
      default:
        return <AlertCircle className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "connected":
        return "bg-green-100 text-green-800";
      case "testing":
        return "bg-blue-100 text-blue-800";
      case "error":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const handleTestConnection = async () => {
    setTestingConnection(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setTestingConnection(false);
  };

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

  return (
    <div className="w-full">
      {/* Sidebar */}

      {/* Main Content */}
      <div className="w-full p-6">
        {!isCreating ? (
          <>
            <div className="flex justify-between items-center mb-8">
              <div>
                <Title>CMS Connections</Title>
                <Text>Manage your content management system integrations</Text>
              </div>
              <Button
                icon={<PlusCircle size={16} />}
                as="link"
                to="/seo/connections/connect"
              >
                Nueva conexión
              </Button>
            </div>

            {/* Stats */}
            {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-gray-500 text-sm font-medium">
                  Total Connections
                </h3>
                <p className="text-3xl font-bold text-gray-900">
                  {connections.length}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-gray-500 text-sm font-medium">
                  Active Connections
                </h3>
                <p className="text-3xl font-bold text-gray-900">
                  {connections.filter((c) => c.status === "connected").length}
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="text-gray-500 text-sm font-medium">
                  Connection Issues
                </h3>
                <p className="text-3xl font-bold text-gray-900">
                  {connections.filter((c) => c.status === "error").length}
                </p>
              </div>
            </div> */}

            {/* Connections Table */}
            <div className="bg-white rounded-lg shadow-sm">
              <DataTable
                data={connections}
                columns={[
                  {
                    key: "name",
                    header: "Nombre",
                    //   render: (item) => (
                    //     <span className="font-medium">{item.name}</span>
                    //   ),
                  },
                  {
                    key: "platform",
                    header: "Categoría",
                    //   render: (item) => (
                    //     <CategoryLabel categories={item.categories} />
                    //   ),
                  },
                  {
                    key: "status",
                    header: "Estado",
                    //   render: (item) => <Statu value={item.statu} />,
                  },
                  {
                    key: "lastSync",
                    header: "Última Actualización",
                    //   render: (item) => (
                    //     <div className="flex items-center">
                    //       <Calendar className="h-4 w-4 text-gray-400 mr-2" />
                    //       {item.updatedAt}
                    //     </div>
                    //   ),
                  },
                ]}
                actions={() => (
                  <div className="flex justify-end space-x-2">
                    <ViewButton />
                    <EditButton />
                    <DeleteButton />
                  </div>
                )}
              />
              {/* <table className="w-full">
                  <thead>
                    <tr className="text-left text-gray-500 border-b">
                      <th className="pb-4">Name</th>
                      <th className="pb-4">Platform</th>
                      <th className="pb-4">Automation</th>
                      <th className="pb-4">Status</th>
                      <th className="pb-4">Last Sync</th>
                      <th className="pb-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {connections.map((connection) => (
                      <tr
                        key={connection.id}
                        className="border-b last:border-0"
                      >
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            {getPlatformIcon(connection.platform)}
                            <span className="font-medium">
                              {connection.name}
                            </span>
                          </div>
                        </td>
                        <td className="py-4 capitalize">
                          {connection.platform}
                        </td>
                        <td className="py-4 capitalize">
                          {connection.automationType.replace("-", " ")}
                        </td>
                        <td className="py-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm ${getStatusColor(connection.status)} capitalize flex items-center gap-1 w-fit`}
                          >
                            {getStatusIcon(connection.status)}
                            {connection.status}
                          </span>
                        </td>
                        <td className="py-4">{connection.lastSync}</td>
                        <td className="py-4">
                          <div className="flex gap-2">
                            <button className="p-2 text-gray-500 hover:text-gray-700">
                              <Eye className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-gray-500 hover:text-gray-700">
                              <Pencil className="w-5 h-5" />
                            </button>
                            <button className="p-2 text-gray-500 hover:text-red-600">
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table> */}
            </div>
          </>
        ) : (
          <div className="max-w-4xl">
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => setIsCreating(false)}
                className="p-2 text-gray-500 hover:text-gray-700"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  New Connection
                </h1>
                <p className="text-gray-600">
                  Configure your CMS integration and automation
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Information */}
              <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Basic Information
                </h2>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Connection Name
                  </label>
                  <input
                    type="text"
                    value={connectionFormData.name}
                    onChange={(e) =>
                      setConnectionFormData({
                        ...connectionFormData,
                        name: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                    placeholder="My Store"
                    required
                  />
                </div>
              </div>

              {/* Platform Selection */}
              <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Choose Platform
                </h2>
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

              {/* Automation Type */}
              <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Choose Automation
                </h2>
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
                        <div className="font-medium text-gray-900">
                          {type.name}
                        </div>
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
                <h2 className="text-lg font-semibold text-gray-900">
                  Connection Details
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      API Key
                    </label>
                    <input
                      type="password"
                      value={connectionFormData.apiKey}
                      onChange={(e) =>
                        setConnectionFormData({
                          ...connectionFormData,
                          apiKey: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      API Secret
                    </label>
                    <input
                      type="password"
                      value={connectionFormData.apiSecret}
                      onChange={(e) =>
                        setConnectionFormData({
                          ...connectionFormData,
                          apiSecret: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Base URL
                    </label>
                    <input
                      type="url"
                      value={connectionFormData.baseUrl}
                      onChange={(e) =>
                        setConnectionFormData({
                          ...connectionFormData,
                          baseUrl: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                      placeholder="https://your-store.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => setShowAdvancedOptions(!showAdvancedOptions)}
                    className="text-sm text-purple-600 hover:text-purple-700 font-medium"
                  >
                    {showAdvancedOptions ? "Hide" : "Show"} Advanced Options
                  </button>
                </div>

                {showAdvancedOptions && (
                  <div className="space-y-4 border-t pt-4">
                    <h3 className="font-medium text-gray-900">
                      Custom Endpoints
                    </h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Products Endpoint
                      </label>
                      <input
                        type="text"
                        value={connectionFormData.customEndpoints.products}
                        onChange={(e) =>
                          setConnectionFormData({
                            ...connectionFormData,
                            customEndpoints: {
                              ...connectionFormData.customEndpoints,
                              products: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                        placeholder="/api/products"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Categories Endpoint
                      </label>
                      <input
                        type="text"
                        value={connectionFormData.customEndpoints.categories}
                        onChange={(e) =>
                          setConnectionFormData({
                            ...connectionFormData,
                            customEndpoints: {
                              ...connectionFormData.customEndpoints,
                              categories: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                        placeholder="/api/categories"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Orders Endpoint
                      </label>
                      <input
                        type="text"
                        value={connectionFormData.customEndpoints.orders}
                        onChange={(e) =>
                          setConnectionFormData({
                            ...connectionFormData,
                            customEndpoints: {
                              ...connectionFormData.customEndpoints,
                              orders: e.target.value,
                            },
                          })
                        }
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                        placeholder="/api/orders"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={handleTestConnection}
                  disabled={testingConnection}
                  className="px-4 py-2 text-purple-600 border border-purple-600 rounded-lg hover:bg-purple-50 flex items-center gap-2"
                >
                  {testingConnection ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Testing...
                    </>
                  ) : (
                    "Test Connection"
                  )}
                </button>
                <div className="space-x-3">
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="px-4 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    Save Connection
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
