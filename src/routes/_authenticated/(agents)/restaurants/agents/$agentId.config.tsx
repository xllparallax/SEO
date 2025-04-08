import { useState, useEffect, useRef } from "react";
import { createFileRoute, useMatch, useParams } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  LuSave,
  LuPlay,
  LuHistory,
  LuCode,
  LuSparkles,
  LuCpu,
  LuMessageSquare,
  LuStore,
  LuPalette,
  LuKey,
  LuEyeOff,
  LuEye,
  LuSendHorizontal,
  LuFilePen,
} from "react-icons/lu";
// import Card, {
//   CardHeader,
//   CardTitle,
//   CardContent,
//   CardFooter,
// } from '../../../../components/ui/card'
// import { Button } from '../../../../components/ui/button'
// import { InputText } from '../../../../components/ui/input'
// import Badge from '../../../../components/ui/badge'
// import { AgentConfig } from '../../../../types/agents'
// import axios from 'axios'
// import { Can } from '../../../../components/auth/can'
// import { authClient } from '../../../../../lib/auth-client'
import clsx from "clsx";
import { InputText } from "../../../../../components/ui/input";
import { authClient } from "../../../../../../lib/auth-client";
import axios from "axios";
import { AgentConfig } from "../../../../../types/agents";
import Card, {
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../../../../components/ui/card";
import { Button } from "../../../../../components/ui/button";
import { Can } from "../../../../../components/can";
import Badge from "../../../../../components/ui/badge";
// import ScheduleSelectorList from "../../../../components/restaurants/ScheduleSelectorList";

export const Route = createFileRoute(
  "/_authenticated/(agents)/restaurants/agents/$agentId/config"
)({
  component: RouteComponent,
});

type ChatMessage = {
  role: "user" | "assistant" | "system";
  content: string;
  timestamp?: Date;
  functionCall?: string;
  additionalContent?: string;
  isError?: boolean;
};

type Provider = {
  id: string;
  provider: string;
  models: string;
};

type ScheduleEntry = {
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
  specialDate?: string;
  descriptionSpecialDate?: string;
  id?: string;
};

interface FullAgentFormData extends RestaurantInfoFormData {
  provider: string;
  models: string;
  nameAgent: string;
  languageAgent: string;
  temperature: string;
  apiKey: string;
  context: string;
  cost: string;
  instruction: string;
  personality: string;
  greetingMessage: string;
  farewellMessage: string;
  communicationStyle: string;
  restaurantSchedule: ScheduleEntry[];
}

interface RestaurantInfoFormData {
  restaurantConcept: string | null;
  restaurantLocation: string | null;
  contactRestaurant: string | null;
  headChef: string | null;
  culinaryPhilosophy: string | null;
  environmentDescription: string | null;
  dressCode: string | null;
  petPolicy: string | null;
  childrenPolicy: string | null;
  homeDelivery: string | null;
  cateringService: string | null;
  specialAgreements: string | null;
  paymentMethods: string | null;
  giftCards: string | null;
  entertainmentDays: string | null;
  entertainmentSchedules: string | null;
  typesEntertainment: string | null;
  kitchenType: string | null;
  iconicDishes: string | null;
  specialDrinks: string | null;
  featuredIngredients: string | null;
  socialNetworks: string | null;
  promotionsAllowed: string | null;
  specialEvents: string | null;
}

function RouteComponent() {
  const { agentId } = useParams({
    from: "/_authenticated/(agents)/restaurants/agents/$agentId/config",
  });

  const { data } = authClient.useSession();

  const [activeTab, setActiveTab] = useState("instructions");
  const [selectedModel, setSelectedModel] = useState<string | null>(null);
  const [customAgent, setCustomAgent] = useState();
  const [showKey, setShowKey] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      role: "user",
      content:
        "Hello, I'd like to make a reservation for 4 people tomorrow at 8pm.",
    },
    {
      role: "assistant",
      content:
        "I'd be happy to help you with a reservation for 4 people tomorrow at 8:00 PM. Let me check if we have availability for that time.",
      functionCall:
        'check_reservation_availability(date: "2023-07-16", time: "20:00", party_size: 4)',
      additionalContent:
        "Great news! We do have availability for 4 people tomorrow at 8:00 PM. Would you like me to make this reservation for you? I'll just need your name and contact number.",
    },
  ]);
  const [message, setMessage] = useState("");
  const chatContainerRef = useRef<HTMLDivElement | null>(null);
  const queryClient = useQueryClient();

  const userRole = (data?.user?.role || "default") as string;

  const [formData, setFormData] = useState<FullAgentFormData>({
    provider: "",
    models: "",
    nameAgent: "",
    languageAgent: "",
    temperature: "",
    apiKey: "",
    context: "",
    cost: "",
    instruction: "",
    personality: "",
    greetingMessage: "",
    farewellMessage: "",
    communicationStyle: "",
    restaurantConcept: "",
    restaurantLocation: "",
    contactRestaurant: "",
    headChef: "",
    culinaryPhilosophy: "",
    environmentDescription: "",
    dressCode: "",
    petPolicy: "",
    childrenPolicy: "",
    homeDelivery: "",
    cateringService: "",
    specialAgreements: "",
    paymentMethods: "",
    giftCards: "",
    entertainmentDays: "",
    entertainmentSchedules: "",
    typesEntertainment: "",
    kitchenType: "",
    iconicDishes: "",
    specialDrinks: "",
    featuredIngredients: "",
    socialNetworks: "",
    promotionsAllowed: "",
    specialEvents: "",
    restaurantSchedule: [],
  });

  const {
    data: getConfigAgent,
    error: agentError,
    isLoading: agentLoading,
  } = useQuery({
    queryKey: ["agentConfig", agentId], // Caché basada en el agentId
    queryFn: async () => {
      if (!agentId) throw new Error("No hay agentId");
      const response = await axios.get(
        `http://localhost:3000/agents/${agentId}`
      );
      console.log(response.data);
      return response.data;
    },
    enabled: !!agentId,
    retry: 2,
  });

  const {
    data: providers,
    error: providersError,
    isLoading: providersLoading,
  } = useQuery<Provider[]>({
    queryKey: ["providersList"],
    queryFn: async () => {
      const response = await axios.get(
        "http://localhost:3000/agents/all/provider"
      );
      return response.data;
    },
    retry: 2,
  });

  const updateAgentMutation = useMutation({
    mutationFn: async (updatedData: Partial<AgentConfig>) => {
      if (!agentId) throw new Error("No agent Id");

      const response = await axios.put(
        `http://localhost:3000/agents/${agentId}`,
        updatedData
      );
      console.log(response.data);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["agentConfig", agentId] });
      alert("Configuración actualizada correctamente 🎉");
    },
    onError: (error) => {
      console.error("Error actualizando el agente:", error);
      alert("Hubo un error al actualizar la configuración ❌");
    },
  });

  const handleSaveConfig = () => {
    if (!getConfigAgent) return;

    const updatedData = {
      provider: formData.provider || getConfigAgent.provider,
      models: selectedModel || formData.models || getConfigAgent.models,
      nameAgent: formData.nameAgent,
      languageAgent: formData.languageAgent,
      temperature: formData.temperature || getConfigAgent.temperature,
      apiKey: formData.apiKey,
      context: formData.context || getConfigAgent.context,
      cost: formData.cost || getConfigAgent.cost,
      instruction: formData.instruction,
      personality: formData.personality || getConfigAgent.personality,
      greetingMessage: formData.greetingMessage,
      farewellMessage: formData.farewellMessage,
      communicationStyle: formData.communicationStyle,

      restaurantConfig: {
        restaurantConcept: formData?.restaurantConcept,
        restaurantLocation: formData?.restaurantLocation,
        contactRestaurant: formData?.contactRestaurant,
        headChef: formData?.headChef,
        culinaryPhilosophy: formData?.culinaryPhilosophy,
        environmentDescription: formData?.environmentDescription,
        dressCode: formData?.dressCode,
        petPolicy: formData?.petPolicy,
        childrenPolicy: formData?.childrenPolicy,
        homeDelivery: formData?.homeDelivery,
        cateringservice: formData?.cateringService,
        specialAgreements: formData?.specialAgreements,
        paymentMethods: formData?.paymentMethods,
        giftCards: formData?.giftCards,
        entertainmentDays: formData?.entertainmentDays,
        entertainmentSchedules: formData?.entertainmentSchedules,
        typesEntertainment: formData?.typesEntertainment,
        kitchenType: formData?.kitchenType,
        iconicDishes: formData?.iconicDishes,
        specialDrinks: formData?.specialDrinks,
        featuredIngredients: formData?.featuredIngredients,
        socialNetworks: formData?.socialNetworks,
        promotionsAllowed: formData?.promotionsAllowed,
        specialEvents: formData?.specialEvents,
      },
      restaurantSchedule: formData.restaurantSchedule || [],
    };

    updateAgentMutation.mutate(updatedData);
  };

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop =
        chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);

  useEffect(() => {
    if (getConfigAgent?.models) {
      setSelectedModel(getConfigAgent.models);
    }
  }, [getConfigAgent]);

  useEffect(() => {
    if (getConfigAgent && Object.keys(getConfigAgent).length > 0) {
      setFormData({
        provider: getConfigAgent.provider || "",
        models: getConfigAgent.models || "",
        nameAgent: getConfigAgent.nameAgent || "",
        languageAgent: getConfigAgent.languageAgent || "",
        temperature: getConfigAgent.temperature || "",
        apiKey: getConfigAgent.apiKey || "",
        context: getConfigAgent.context || "",
        cost: getConfigAgent.cost || "",
        instruction: getConfigAgent.instruction || "",
        personality: getConfigAgent.personality || "",
        greetingMessage: getConfigAgent.greetingMessage || "",
        farewellMessage: getConfigAgent.farewellMessage || "",
        communicationStyle: getConfigAgent.communicationStyle || "",
        // Add restaurant information fields
        restaurantConcept: getConfigAgent?.restaurantConcept || "",
        restaurantLocation: getConfigAgent?.restaurantLocation || "",
        contactRestaurant: getConfigAgent?.contactRestaurant || "",
        headChef: getConfigAgent?.headChef || "",
        culinaryPhilosophy: getConfigAgent?.culinaryPhilosophy || "",
        environmentDescription: getConfigAgent?.environmentDescription || "",
        dressCode: getConfigAgent?.dressCode || "",
        petPolicy: getConfigAgent?.petPolicy || "",
        childrenPolicy: getConfigAgent?.childrenPolicy || "",
        homeDelivery: getConfigAgent?.homeDelivery || "",
        cateringService: getConfigAgent?.cateringService || "",
        specialAgreements: getConfigAgent?.specialAgreements || "",
        paymentMethods: getConfigAgent?.paymentMethods || "",
        giftCards: getConfigAgent?.giftCards || "",
        entertainmentDays: getConfigAgent?.entertainmentDays || "",
        entertainmentSchedules: getConfigAgent?.entertainmentSchedules || "",
        typesEntertainment: getConfigAgent?.typesEntertainment || "",
        kitchenType: getConfigAgent?.kitchenType || "",
        iconicDishes: getConfigAgent?.iconicDishes || "",
        specialDrinks: getConfigAgent?.specialDrinks || "",
        featuredIngredients: getConfigAgent?.featuredIngredients || "",
        socialNetworks: getConfigAgent?.socialNetworks || "",
        promotionsAllowed: getConfigAgent?.promotionsAllowed || "",
        specialEvents: getConfigAgent?.specialEvents || "",
        // add restaurantSchedule
        restaurantSchedule: getConfigAgent?.restaurantSchedule || [],
      });
    }
  }, [getConfigAgent]);

  const functionExamples = [
    {
      name: "check_reservation_availability",
      description:
        "Check if tables are available for reservation at a specific date and time",
      parameters: {
        date: "YYYY-MM-DD format date",
        time: "HH:MM format time",
        party_size: "Number of guests",
      },
    },
    {
      name: "create_reservation",
      description: "Create a new reservation",
      parameters: {
        customer_name: "Full name of the customer",
        customer_phone: "Phone number",
        date: "YYYY-MM-DD format date",
        time: "HH:MM format time",
        party_size: "Number of guests",
        special_requests: "Any special requests (optional)",
      },
    },
    {
      name: "get_menu_items",
      description: "Get menu items by category or dietary restrictions",
      parameters: {
        category: "Category of food (e.g., appetizers, main, dessert)",
        dietary_restrictions:
          "Dietary restrictions (e.g., vegetarian, gluten-free)",
      },
    },
  ];

  const communicationStyles = [
    { id: "formal", name: "Formal" },
    { id: "friendly", name: "Friendly" },
    { id: "casual", name: "Casual" },
    { id: "enthusiastic", name: "Enthusiastic" },
    { id: "professional", name: "Professional" },
  ];

  const sendMessageMutation = useMutation({
    mutationFn: async (newMessage: string) => {
      const response = await axios.post("http://localhost:3000/agents/chat", {
        message: newMessage,
        agentId: agentId,
      });
      return response.data;
    },
    onSuccess: (data) => {
      // Add the assistant's response to chat history
      setChatHistory((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.response.content,
          timestamp: new Date(),
        },
      ]);

      // Invalidate and refetch any relevant queries
      queryClient.invalidateQueries({ queryKey: ["chat"] });
    },
    onError: (error) => {
      console.error("Error sending message:", error);
      // Add error message to chat
      setChatHistory((prev) => [
        ...prev,
        {
          role: "system",
          content:
            "Lo siento, hubo un error al procesar tu mensaje. Por favor, intenta de nuevo.",
          timestamp: new Date(),
          isError: true,
        },
      ]);
    },
  });

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    // Add user message to chat history
    const userMessage: ChatMessage = {
      role: "user",
      content: message,
      timestamp: new Date(),
    };

    setChatHistory((prev) => [...prev, userMessage]);

    sendMessageMutation.mutate(message);

    setMessage("");
  };

  const renderPersonalityTab = () => (
    <div className="p-6 max-h-screen overflow-y-auto">
      {getConfigAgent ? (
        <>
          <p className="text-sm text-text-light mb-4">
            Configure los ajustes de personalidad del agente de este
            restaurante. Estos ajustes afectan la forma en que el agente
            interactúa con los clientes.
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Nombre del agente
              </label>
              <InputText
                type="text"
                value={formData.nameAgent || ""}
                onChange={(e) =>
                  setFormData({ ...formData, nameAgent: e.target.value })
                }
                placeholder="Enter a name for the AI assistant"
              />
              <p className="text-xs text-text-light mt-1">
                Este nombre se mostrará a los clientes cuando interactúen con el
                agente.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Personalidad del restaurante
              </label>
              <p className="text-xs text-text-light mb-2">
                Describe la atmósfera y el estilo de servicio de tu restaurante
                para ayudar al asistente de IA a adaptarse a la voz de tu marca.
              </p>
              <textarea
                value={formData.personality || ""}
                onChange={(e) =>
                  setFormData({ ...formData, personality: e.target.value })
                }
                className="w-full h-32 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Mensaje de saludo
              </label>
              <p className="text-xs text-text-light mb-2">
                Este es el primer mensaje que verán los clientes cuando inicien
                una conversación.
              </p>
              <textarea
                value={formData.greetingMessage || ""}
                onChange={(e) =>
                  setFormData({ ...formData, greetingMessage: e.target.value })
                }
                className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Mensaje de despedida
              </label>
              <p className="text-xs text-text-light mb-2">
                Este mensaje se enviará cuando finalice una conversación.
              </p>
              <textarea
                value={formData.farewellMessage || ""}
                onChange={(e) =>
                  setFormData({ ...formData, farewellMessage: e.target.value })
                }
                className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Estilo de comunicación
              </label>
              <select
                value={formData.communicationStyle || "friendly"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    communicationStyle: e.target.value,
                  })
                }
                className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
              >
                {communicationStyles.map((style) => (
                  <option key={style.id} value={style.id}>
                    {style.name}
                  </option>
                ))}
              </select>
              <p className="text-xs text-text-light mt-1">
                El tono general que utilizará el asistente de IA durante las
                conversaciones.
              </p>
            </div>

            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-text-dark">
                Usar emojis
              </label>
              <div className="relative inline-block w-10 mr-2 align-middle select-none">
                <input
                  type="checkbox"
                  id="toggle-emoji"
                  // checked={personalityConfig.use_emojis}
                  // onChange={(e) => setPersonalityConfig({ ...personalityConfig, use_emojis: e.target.checked })}
                  className="sr-only"
                />
                <label
                  htmlFor="toggle-emoji"
                  className="block h-6 rounded-full cursor-pointer bg-gray-300 before:absolute before:h-5 before:w-5 before:left-0.5 before:top-0.5 before:rounded-full before:bg-white before:transition-all before:duration-300 peer-checked:bg-primary peer-checked:before:translate-x-4"
                ></label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Lenguaje
              </label>
              <select
                value={getConfigAgent.languageAgent || "español"}
                onChange={(e) =>
                  setFormData({ ...formData, languageAgent: e.target.value })
                }
                className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
              >
                <option value="español">Español</option>
                <option value="ingles">inglés</option>
                <option value="france">Francés</option>
                <option value="italia">Italiano</option>
                <option value="aleman">Aleman</option>
              </select>
              <p className="text-xs text-text-light mt-1">
                El idioma principal que utilizará el asistente de IA.
              </p>
            </div>

            {/* <div className="pt-4">
              <Button
                className="w-full"
                leftIcon={<Save size={16} />}
                onClick={handleSavePersonalityConfig}
                isLoading={saving}
              >
                Save Personality Settings
              </Button>
            </div> */}
          </div>
        </>
      ) : (
        <p>Error al cargar la pagina</p>
      )}
    </div>
  );

  const renderRestaurantInfoTab = () => (
    <div className="p-6 max-h-screen overflow-y-auto">
      {getConfigAgent ? (
        <>
          {/* <div className='p-6 max-h-screen overflow-y-auto'> */}
          <p className="text-sm text-text-light mb-4">
            Configure la información de su restaurante. Estos detalles ayudarán
            al agente a proporcionar información precisa a los clientes.
          </p>

          <div className="space-y-6">
            {/* Información básica del restaurante */}
            <div className="pb-4 border-b border-gray-200">
              <h3 className="text-md font-medium text-text-dark mb-3">
                Información básica
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Concepto del restaurante
                  </label>
                  <textarea
                    value={formData.restaurantConcept || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        restaurantConcept: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Describa el concepto de su restaurante"
                  />
                  <p className="text-xs text-text-light mt-1">
                    Una descripción general del concepto y tema de su
                    restaurante.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Ubicación
                  </label>
                  <InputText
                    type="text"
                    value={formData.restaurantLocation || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        restaurantLocation: e.target.value,
                      })
                    }
                    placeholder="Dirección completa del restaurante"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Información de contacto
                  </label>
                  <textarea
                    value={formData.contactRestaurant || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        contactRestaurant: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Teléfono, email, sitio web, etc."
                  />
                </div>
              </div>
            </div>

            {/* Horarios */}
            <div className="pb-4 border-b border-gray-200">
              <h3 className="text-md font-medium text-text-dark mb-3">
                Horarios
              </h3>
              <p className="text-sm text-text-light mb-4">
                Agrega los horarios de apertura, días de cierre o fechas
                especiales del restaurante.
              </p>

              {/* <ScheduleSelectorList
                value={formData.restaurantSchedule || []}
                onChange={(val) =>
                  setFormData({ ...formData, restaurantSchedule: val })
                }
              /> */}
            </div>

            {/* Información culinaria */}
            <div className="pb-4 border-b border-gray-200">
              <h3 className="text-md font-medium text-text-dark mb-3">
                Información culinaria
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Chef principal
                  </label>
                  <InputText
                    type="text"
                    value={formData.headChef || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, headChef: e.target.value })
                    }
                    placeholder="Nombre del chef principal"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Filosofía culinaria
                  </label>
                  <textarea
                    value={formData.culinaryPhilosophy || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        culinaryPhilosophy: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Describa la filosofía culinaria del restaurante"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Tipo de cocina
                  </label>
                  <InputText
                    type="text"
                    value={formData.kitchenType || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, kitchenType: e.target.value })
                    }
                    placeholder="Ej: Italiana, Mediterránea, Fusión, etc."
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Platos emblemáticos
                  </label>
                  <textarea
                    value={formData.iconicDishes || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, iconicDishes: e.target.value })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Liste los platos más representativos"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Bebidas especiales
                  </label>
                  <textarea
                    value={formData.specialDrinks || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        specialDrinks: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Cócteles o bebidas especiales del restaurante"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Ingredientes destacados
                  </label>
                  <textarea
                    value={formData.featuredIngredients || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        featuredIngredients: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Ingredientes especiales o de origen local"
                  />
                </div>
              </div>
            </div>

            {/* Ambiente y políticas */}
            <div className="pb-4 border-b border-gray-200">
              <h3 className="text-md font-medium text-text-dark mb-3">
                Ambiente y políticas
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Descripción del ambiente
                  </label>
                  <textarea
                    value={formData.environmentDescription || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        environmentDescription: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Describa el ambiente y decoración del restaurante"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Código de vestimenta
                  </label>
                  <InputText
                    type="text"
                    value={formData.dressCode || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, dressCode: e.target.value })
                    }
                    placeholder="Ej: Casual, Formal, Elegante casual, etc."
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Política de mascotas
                  </label>
                  <InputText
                    type="text"
                    value={formData.petPolicy || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, petPolicy: e.target.value })
                    }
                    placeholder="¿Se permiten mascotas? ¿Bajo qué condiciones?"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Política para niños
                  </label>
                  <InputText
                    type="text"
                    value={formData.childrenPolicy || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        childrenPolicy: e.target.value,
                      })
                    }
                    placeholder="¿Hay menú infantil? ¿Áreas para niños?"
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Servicios */}
            <div className="pb-4 border-b border-gray-200">
              <h3 className="text-md font-medium text-text-dark mb-3">
                Servicios
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Entrega a domicilio
                  </label>
                  <InputText
                    type="text"
                    value={formData.homeDelivery || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, homeDelivery: e.target.value })
                    }
                    placeholder="Detalles sobre servicio a domicilio"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Servicio de catering
                  </label>
                  <InputText
                    type="text"
                    value={formData.cateringService || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        cateringService: e.target.value,
                      })
                    }
                    placeholder="¿Ofrece servicio de catering? Detalles"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Acuerdos especiales
                  </label>
                  <textarea
                    value={formData.specialAgreements || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        specialAgreements: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Acuerdos especiales para grupos, eventos, etc."
                  />
                </div>
              </div>
            </div>

            {/* Pagos y tarjetas regalo */}
            <div className="pb-4 border-b border-gray-200">
              <h3 className="text-md font-medium text-text-dark mb-3">Pagos</h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Métodos de pago
                  </label>
                  <InputText
                    type="text"
                    value={formData.paymentMethods || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        paymentMethods: e.target.value,
                      })
                    }
                    placeholder="Efectivo, tarjetas, transferencias, etc."
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Tarjetas regalo
                  </label>
                  <InputText
                    type="text"
                    value={formData.giftCards || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, giftCards: e.target.value })
                    }
                    placeholder="¿Ofrece tarjetas regalo? Detalles"
                    className="w-full"
                  />
                </div>
              </div>
            </div>

            {/* Entretenimiento */}
            <div className="pb-4 border-b border-gray-200">
              <h3 className="text-md font-medium text-text-dark mb-3">
                Entretenimiento
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Días de entretenimiento
                  </label>
                  <InputText
                    type="text"
                    value={formData.entertainmentDays || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        entertainmentDays: e.target.value,
                      })
                    }
                    placeholder="Ej: Viernes, Sábados, etc."
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Horarios de entretenimiento
                  </label>
                  <InputText
                    type="text"
                    value={formData.entertainmentSchedules || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        entertainmentSchedules: e.target.value,
                      })
                    }
                    placeholder="Ej: 20:00 - 23:00"
                    className="w-full"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Tipos de entretenimiento
                  </label>
                  <textarea
                    value={formData.typesEntertainment || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        typesEntertainment: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Música en vivo, DJ, espectáculos, etc."
                  />
                </div>
              </div>
            </div>

            {/* Marketing y promociones */}
            <div>
              <h3 className="text-md font-medium text-text-dark mb-3">
                Marketing y eventos
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Redes sociales
                  </label>
                  <textarea
                    value={formData.socialNetworks || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        socialNetworks: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Enlaces a perfiles de redes sociales"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Promociones permitidas
                  </label>
                  <textarea
                    value={formData.promotionsAllowed || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        promotionsAllowed: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Tipos de promociones que ofrece el restaurante"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text-dark mb-1">
                    Eventos especiales
                  </label>
                  <textarea
                    value={formData.specialEvents || ""}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        specialEvents: e.target.value,
                      })
                    }
                    className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                    placeholder="Eventos especiales, cenas temáticas, etc."
                  />
                </div>
              </div>
            </div>

            {/* <div className="pt-4">
              <Button
                className="w-full"
                leftIcon={<Save size={16} />}
                onClick={handleSaveRestaurantInfo}
                isLoading={saving}
              >
                Guardar información del restaurante
              </Button>
            </div> */}
          </div>
          {/* </div> */}
        </>
      ) : (
        <p>Error al cargar la página</p>
      )}
    </div>
  );

  if (
    (!agentId || agentId === "undefined" || agentId === "null") &&
    userRole === "user"
  ) {
    return (
      <div className="w-full flex flex-col items-center justify-center h-[70vh] text-center px-4">
        <h2 className="text-xl font-semibold text-text-dark mb-2">
          Aún no tienes un agente asignado
        </h2>
        <p className="text-sm text-text-light">
          Por favor, espera a que un administrador te asigne un agente para
          poder configurar y usar los servicios de IA.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full p-6 max-h-screen overflow-y-auto">
      {agentLoading && <p>Cargando configuración...</p>}
      {agentError && <p>Error al cargar datos</p>}

      <div
        className={clsx(
          // 'w-full',
          userRole !== "user" && "grid grid-cols-1 lg:grid-cols-3 gap-6",
          userRole === "user" && "flex justify-center"
        )}
      >
        {getConfigAgent ? (
          <>
            <div
              className={clsx(
                "space-y-6",
                userRole === "user"
                  ? "w-full max-w-6xl mx-auto"
                  : "lg:col-span-2"
              )}
            >
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle>
                      Configuración del agente para{" "}
                      <span>{getConfigAgent.nameOrganization}</span>
                    </CardTitle>
                    <div className="flex justify-center items-center space-x-2">
                      {/* <Button
                        variant="outline"
                        className="flex items-center cursor-pointer justify-center gap-2 border-2 px-4 py-2 rounded-full hover:text-white focus:ring-0 focus:outline-none"
                      >
                        <LuHistory size={16} className="inline-block" />
                        <span className="leading-none ml-1">Historial</span>
                      </Button> */}

                      <Button
                        variant="outline"
                        onClick={handleSaveConfig}
                        disabled={updateAgentMutation.isPending}
                        className="flex items-center cursor-pointer justify-center gap-2 border-2 px-4 py-2 rounded-full hover:text-white focus:ring-0 focus:outline-none"
                      >
                        <LuSave size={16} className="inline-block" />
                        <span className="leading-none ml-1">
                          {updateAgentMutation.isPending
                            ? "Guardando..."
                            : "Guardar"}
                        </span>
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border-b border-gray-200">
                    <nav className="flex space-x-8">
                      {[
                        {
                          id: "instructions",
                          label: "Instructions",
                          icon: <LuMessageSquare size={16} />,
                          allowedRoles: ["super_admin", "admin", "user"],
                        },
                        {
                          id: "personality",
                          label: "Personality",
                          icon: <LuPalette size={16} />,
                          allowedRoles: ["super_admin", "admin", "user"],
                        },
                        {
                          id: "information",
                          label: "Information",
                          icon: <LuFilePen size={16} />,
                          allowedRoles: ["super_admin", "admin", "user"],
                        },
                        {
                          id: "functions",
                          label: "Functions",
                          icon: <LuCode size={16} />,
                          allowedRoles: ["super_admin", "admin"],
                        },
                        {
                          id: "parameters",
                          label: "Parameters",
                          icon: <LuSparkles size={16} />,
                          allowedRoles: ["super_admin", "admin"],
                        },
                        {
                          id: "apikeys",
                          label: "API Keys",
                          icon: <LuKey size={16} />,
                          allowedRoles: ["super_admin", "admin"],
                        },
                      ]
                        .filter((tab) => tab.allowedRoles.includes(userRole))
                        .map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center py-3 px-1 border-b-2 font-medium text-sm ${
                              activeTab === tab.id
                                ? "border-primary text-primary"
                                : "border-transparent text-text-light hover:text-text-dark hover:border-gray-300"
                            }`}
                          >
                            <span className="mr-2">{tab.icon}</span>
                            {tab.label}
                          </button>
                        ))}
                    </nav>
                  </div>

                  <div className="mt-4">
                    {activeTab === "instructions" && (
                      <div>
                        <p className="text-sm text-text-light mb-2">
                          Define las instrucciones básicas para todos los
                          agentes del restaurante. Estas instrucciones se
                          aplicarán a todos los agentes y se pueden personalizar
                          para cada restaurante.
                        </p>
                        <textarea
                          value={formData.instruction}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              instruction: e.target.value,
                            })
                          }
                          className="w-full h-80 p-3 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                        />
                      </div>
                    )}

                    {activeTab === "personality" && renderPersonalityTab()}

                    {activeTab === "functions" && (
                      <div>
                        <p className="text-sm text-text-light mb-4">
                          Configure llamadas de función que los agentes pueden
                          usar para interactuar con sus servicios de backend.
                        </p>

                        <div className="space-y-4">
                          {/* {functionExamples.map((func, index) => (
                            <div
                              key={index}
                              className="border border-gray-200 rounded-md p-4"
                            >
                              <div className="flex justify-between items-start">
                                <div>
                                  <h3 className="font-medium text-text-dark">
                                    {func.name}
                                  </h3>
                                  <p className="text-sm text-text-light mt-1">
                                    {func.description}
                                  </p>
                                </div>
                                <div className="flex space-x-2">
                                  <Button
                                    variant="outline"
                                    className="cursor-pointer hover:text-white focus:ring-0 focus:outline-none"
                                  >
                                    Editar
                                  </Button>
                                  <Button
                                    variant="outline"
                                    className="cursor-pointer hover:text-white focus:ring-0 focus:outline-none"
                                  >
                                    Eliminar
                                  </Button>
                                </div>
                              </div>

                              <div className="mt-3">
                                <h4 className="text-sm font-medium text-text-dark">
                                  Parameters:
                                </h4>
                                <div className="mt-1 grid grid-cols-2 gap-2">
                                  {Object.entries(func.parameters).map(
                                    ([key, value]) => (
                                      <div key={key} className="text-xs">
                                        <span className="font-mono text-primary-dark">
                                          {key}
                                        </span>
                                        : {value}
                                      </div>
                                    ),
                                  )}
                                </div>
                              </div>
                            </div>
                          ))} */}

                          <Button
                            variant="outline"
                            className="w-full cursor-pointer hover:text-white focus:ring-0 focus:outline-none"
                          >
                            Agregar nueva función
                          </Button>
                        </div>
                      </div>
                    )}

                    {activeTab === "information" && renderRestaurantInfoTab()}

                    {activeTab === "parameters" && (
                      <div>
                        <p className="text-sm text-text-light mb-4">
                          Configurar parámetros globales para todos los agentes.
                        </p>

                        <div className="space-y-4">
                          <div>
                            <label className="block text-sm font-medium text-text-dark mb-1">
                              Temperatura
                            </label>
                            <div className="flex items-center">
                              <input
                                type="range"
                                min="0"
                                max="2"
                                step="0.1"
                                defaultValue="0.7"
                                className="w-full mr-3"
                              />
                              <span className="text-sm font-medium w-10">
                                0.7
                              </span>
                            </div>
                            <p className="text-xs text-text-light mt-1">
                              <span className="font-bold">
                                Controla la aleatoriedad:
                              </span>{" "}
                              los valores más bajos son más deterministas, los
                              valores más altos son más creativos.
                            </p>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-text-dark mb-1">
                              Longitud máxima de respuesta
                            </label>
                            <InputText
                              type="number"
                              defaultValue={1000}
                              className="w-full"
                            />
                            <p className="text-xs text-text-light mt-1">
                              Número máximo de tokens en la respuesta del
                              agente.
                            </p>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-text-dark mb-1">
                              Umbral de transferencia humana
                            </label>
                            <div className="flex items-center">
                              <InputText
                                type="range"
                                min="0"
                                max="1"
                                step="0.05"
                                defaultValue="0.35"
                                className="w-full mr-3"
                              />
                              <span className="text-sm font-medium w-10">
                                0.35
                              </span>
                            </div>
                            <p className="text-xs text-text-light mt-1">
                              Umbral de confianza por debajo del cual el agente
                              sugerirá la transferencia a un humano.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === "apikeys" && (
                      <Card>
                        <CardHeader>
                          <CardTitle>API Key Configuration</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-text-light mb-4">
                            Configura las claves API para diferentes proveedores
                            de IA en cada restaurante. Cada restaurante puede
                            tener sus propias claves API para el seguimiento del
                            uso y la facturación.
                          </p>

                          <div className="p-4 bg-gray-50 rounded-md mb-4">
                            <div className="flex items-center mb-2">
                              {getConfigAgent?.logo ? (
                                <img
                                  src={getConfigAgent.logo}
                                  alt={getConfigAgent.nameOrganization}
                                  className="w-8 h-8 rounded-md mr-3"
                                />
                              ) : (
                                <div className="w-8 h-8 rounded-md bg-primary-light/10 flex items-center justify-center text-primary font-bold mr-3">
                                  {getConfigAgent?.nameOraganization || "?"}
                                </div>
                              )}
                              <h3 className="font-medium">
                                {getConfigAgent?.nameOrganization ||
                                  "Unknown Restaurant"}
                              </h3>
                            </div>
                            <p className="text-sm text-text-light">
                              {getConfigAgent?.address ||
                                "Address not available"}
                            </p>
                          </div>

                          <div className="space-y-6">
                            <div className="flex flex-col space-y-2">
                              <div className="flex items-center justify-between mb-1">
                                <label className="text-sm font-medium text-text-dark">
                                  {getConfigAgent.provider} API Key
                                </label>
                              </div>

                              <div className="flex">
                                <div className="relative flex-1">
                                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <LuKey
                                      size={16}
                                      className="text-gray-400"
                                    />
                                  </div>
                                  <input
                                    type={showKey ? "text" : "password"}
                                    value={formData.apiKey || ""}
                                    onChange={(e) =>
                                      setFormData({
                                        ...formData,
                                        apiKey: e.target.value,
                                      })
                                    }
                                    // placeholder={`Enter ${providerName} API key`}
                                    className="pl-10 pr-10 py-2 w-full border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                                    // disabled={loading}
                                  />
                                  <button
                                    type="button"
                                    onClick={() => setShowKey(!showKey)}
                                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                  >
                                    {showKey ? (
                                      <LuEyeOff
                                        size={16}
                                        className="text-gray-400"
                                      />
                                    ) : (
                                      <LuEye
                                        size={16}
                                        className="text-gray-400"
                                      />
                                    )}
                                  </button>
                                </div>

                                {/* <div className="flex ml-2 space-x-1">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  leftIcon={<Save size={14} />}
                                  onClick={handleSaveKey}
                                  isLoading={saving}
                                  disabled={loading}
                                >
                                  Save
                                </Button>

                                {keyExists && (
                                  <Button
                                    size="sm"
                                    variant="ghost"
                                    onClick={handleDeleteKey}
                                    disabled={loading || saving}
                                  >
                                    <Trash2 size={14} className="text-red-500" />
                                  </Button>
                                )}
                              </div> */}
                              </div>

                              <p className="text-xs text-text-light mt-1">
                                {getConfigAgent.provider === "openai"
                                  ? "Get your API key from OpenAI dashboard"
                                  : getConfigAgent.provider === "anthropic"
                                    ? "Get your API key from Anthropic Console"
                                    : `Enter your ${getConfigAgent.provider} API key`}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    )}
                  </div>
                </CardContent>
                <CardFooter>
                  <div className="flex justify-between items-center w-full">
                    <div className="flex items-center">
                      <Can role="super_admin">
                        <Button
                          variant="outline"
                          className="cursor-pointer hover:text-white focus:ring-0 focus:outline-none"
                        >
                          Probar Agente
                        </Button>
                      </Can>
                    </div>
                    <p className="text-xs text-text-light">
                      <span className="font-bold">Última actualización:</span>
                      hace 2 horas por el usuario administrador
                    </p>
                  </div>
                </CardFooter>
              </Card>

              <Can role="super_admin">
                <Card>
                  <CardHeader className="bg-main text-white py-3 px-4 rounded-sm">
                    <CardTitle className="flex items-center gap-3 text-base font-medium">
                      <div className="w-10 h-10 rounded-full bg-main-hover flex items-center justify-center text-white">
                        {getConfigAgent.nameAgent?.charAt(0) || "A"}
                      </div>
                      <div>
                        <p className="font-semibold">
                          {getConfigAgent.nameAgent}
                        </p>
                        <p className="text-xs text-emerald-100">En línea</p>
                      </div>
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="p-0 flex-1 flex flex-col h-[400px]">
                    <div
                      ref={chatContainerRef}
                      className="bg-[#e5ddd5] bg-opacity-30 p-3 flex-1 overflow-y-auto space-y-3 rounded-sm"
                    >
                      {chatHistory.map((chat, index) => (
                        <div
                          key={index}
                          className={`flex items-start mb-4 ${
                            chat.role === "user"
                              ? "justify-end"
                              : "justify-start"
                          }`}
                        >
                          <div
                            className={`max-w-[75%] md:max-w-[60%] ${
                              chat.role === "user" ? "ml-2" : "mr-2"
                            }`}
                          >
                            <div
                              className={`${
                                chat.role === "user"
                                  ? "bg-white"
                                  : chat.isError
                                    ? "bg-red-100"
                                    : "bg-main-light text-white"
                              } rounded-lg p-3 shadow-sm`}
                            >
                              <p className="text-sm">{chat.content}</p>
                              {chat.functionCall && (
                                <div className="mt-2 p-2 bg-[#605EA1] rounded text-xs font-mono">
                                  Function called: {chat.functionCall}
                                </div>
                              )}
                              {chat.additionalContent && (
                                <p className="text-sm mt-2">
                                  {chat.additionalContent}
                                </p>
                              )}
                              <p className="text-[10px] text-gray-500 text-right mt-1 flex items-center justify-end gap-1">
                                {chat.timestamp
                                  ? chat.timestamp.toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })
                                  : new Date().toLocaleTimeString([], {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    })}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={handleSendMessage}
                      className="flex items-center bg-[#f0f2f5] p-2 rounded-sm"
                    >
                      <div className="flex-1 flex items-center bg-white rounded-full px-3 py-2">
                        <input
                          type="text"
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Escribe un mensaje..."
                          className="flex-1 outline-none text-sm border-none focus:ring-0"
                        />
                      </div>
                      <Button
                        type="submit"
                        disabled={
                          sendMessageMutation.isPending || !message.trim()
                        }
                        className={`ml-2 ${
                          sendMessageMutation.isPending || !message.trim()
                            ? ""
                            : ""
                        } text-white rounded-full p-3 flex items-center justify-center`}
                      >
                        <LuSendHorizontal size={16} />
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </Can>
            </div>

            <Can role="super_admin">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Model Selection</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-text-light mb-4">
                      Select the default AI model for all agents. This can be
                      overridden per restaurant.
                    </p>

                    <div className="space-y-3">
                      {providers?.map((model) => (
                        <div
                          key={model.id}
                          onClick={() => setSelectedModel(model.models)}
                          className={`p-3 border rounded-md cursor-pointer transition-colors ${
                            selectedModel === model.models
                              ? "border-primary bg-primary-light/10"
                              : "border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div className="flex items-center">
                              <LuCpu
                                size={18}
                                className={
                                  selectedModel === model.id
                                    ? "text-primary"
                                    : "text-gray-400"
                                }
                              />
                              <span className="ml-2 font-medium">
                                {model.models}
                              </span>
                            </div>
                            {selectedModel === model.models && (
                              <Badge variant="primary">Selected</Badge>
                            )}
                          </div>
                          <div className="mt-2 flex items-center text-xs text-text-light">
                            <span className="mr-3">
                              Provider: {model.provider}
                            </span>
                            <span className="mr-3">Context: --- </span>
                            <span>Cost: ---</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* <Card>
              <CardHeader>
                <CardTitle>Restaurant-Specific Overrides</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-text-light mb-4">
                  Configure which settings restaurants can override in their
                  dashboards.
                </p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-text-dark">
                      Agent Personality
                    </label>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 text-primary focus:ring-primary-light rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-text-dark">
                      Greeting Messages
                    </label>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 text-primary focus:ring-primary-light rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-text-dark">
                      Response Style
                    </label>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 text-primary focus:ring-primary-light rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-text-dark">
                      Model Selection
                    </label>
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-primary focus:ring-primary-light rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-text-dark">
                      Function Calls
                    </label>
                    <input
                      type="checkbox"
                      className="h-4 w-4 text-primary focus:ring-primary-light rounded"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium text-text-dark">
                      Temperature
                    </label>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="h-4 w-4 text-primary focus:ring-primary-light rounded"
                    />
                  </div>
                </div>
              </CardContent>
            </Card> */}
              </div>
            </Can>
          </>
        ) : (
          <p>No hay configuración disponible.</p>
        )}
      </div>
    </div>
  );
}
