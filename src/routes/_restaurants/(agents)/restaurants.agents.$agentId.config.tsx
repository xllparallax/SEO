import { useState, useEffect } from 'react'
import { createFileRoute, useMatch, useParams } from '@tanstack/react-router'
import { useQuery } from "@tanstack/react-query";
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
} from 'react-icons/lu'
import Card, {
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from '../../../components/ui/card'
import { Button } from '../../../components/button'
import Input from '../../../components/ui/input'
import Badge from '../../../components/ui/badge'
import { AgentConfig } from '../../../types/agents'
import axios from "axios";

export const Route = createFileRoute(
  '/_restaurants/(agents)/restaurants/agents/$agentId/config',
)({
  component: RouteComponent,
})

function RouteComponent() {
  const [activeTab, setActiveTab] = useState('instructions')
  const [selectedModel, setSelectedModel] = useState('gpt-4')
  const { agentId } = useParams({ from: '/_restaurants/(agents)/restaurants/agents/$agentId/config' })
  const [customAgent, setCustomAgent] = useState()
  const [showKey, setShowKey] = useState(false);

  const models = [
    {
      id: 'gpt-4',
      name: 'GPT-4 Turbo',
      provider: 'OpenAI',
      tokens: '128K',
      cost: '$$',
    },
    {
      id: 'gpt-3.5',
      name: 'GPT-3.5 Turbo',
      provider: 'OpenAI',
      tokens: '16K',
      cost: '$',
    },
    {
      id: 'claude-3-opus',
      name: 'Claude 3 Opus',
      provider: 'Anthropic',
      tokens: '200K',
      cost: '$$$',
    },
    {
      id: 'claude-3-sonnet',
      name: 'Claude 3 Sonnet',
      provider: 'Anthropic',
      tokens: '180K',
      cost: '$$',
    },
    {
      id: 'deepseek-coder',
      name: 'DeepSeek Coder',
      provider: 'DeepSeek',
      tokens: '32K',
      cost: '$',
    },
  ]

  const functionExamples = [
    {
      name: 'check_reservation_availability',
      description:
        'Check if tables are available for reservation at a specific date and time',
      parameters: {
        date: 'YYYY-MM-DD format date',
        time: 'HH:MM format time',
        party_size: 'Number of guests',
      },
    },
    {
      name: 'create_reservation',
      description: 'Create a new reservation',
      parameters: {
        customer_name: 'Full name of the customer',
        customer_phone: 'Phone number',
        date: 'YYYY-MM-DD format date',
        time: 'HH:MM format time',
        party_size: 'Number of guests',
        special_requests: 'Any special requests (optional)',
      },
    },
    {
      name: 'get_menu_items',
      description: 'Get menu items by category or dietary restrictions',
      parameters: {
        category: 'Category of food (e.g., appetizers, main, dessert)',
        dietary_restrictions:
          'Dietary restrictions (e.g., vegetarian, gluten-free)',
      },
    },
  ]

  const communicationStyles = [
    { id: 'formal', name: 'Formal' },
    { id: 'friendly', name: 'Friendly' },
    { id: 'casual', name: 'Casual' },
    { id: 'enthusiastic', name: 'Enthusiastic' },
    { id: 'professional', name: 'Professional' }
  ];

  const { data: getConfigAgent, error, isLoading } = useQuery({
    queryKey: ["agentConfig", agentId], // Caché basada en el agentId
    queryFn: async () => {
      if (!agentId) throw new Error("No hay agentId");
      const response = await axios.get(`http://localhost:3000/agents/${agentId}`);
      console.log(response.data)
      return response.data;
    },
    enabled: !!agentId, // Solo ejecuta la consulta si agentId está definido
    retry: 2, // Reintenta la petición si falla
  });

  if (isLoading) return <p>Cargando configuración...</p>;
  if (error) return <p>Error: {error.message}</p>;

  const renderPersonalityTab = () => (
    <div>
      {getConfigAgent ? (
        <>
          <p className="text-sm text-text-light mb-4">
            Configure los ajustes de personalidad del agente de este restaurante. Estos ajustes afectan la forma en que el agente interactúa con los clientes.
          </p>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Nombre del agente
              </label>
              <Input
                type="text"
                value={getConfigAgent.nameAgent || ''}
                // onChange={(e) => setPersonalityConfig({ ...personalityConfig, name: e.target.value })}
                placeholder="Enter a name for the AI assistant"
              />
              <p className="text-xs text-text-light mt-1">
                Este nombre se mostrará a los clientes cuando interactúen con el agente.
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Personalidad del restaurante
              </label>
              <p className="text-xs text-text-light mb-2">
                Describe la atmósfera y el estilo de servicio de tu restaurante para ayudar al asistente de IA a adaptarse a la voz de tu marca.
              </p>
              <textarea
                // value={personalityConfig.personality || ''}
                // onChange={(e) => setPersonalityConfig({ ...personalityConfig, personality: e.target.value })}
                className="w-full h-32 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Mensaje de saludo
              </label>
              <p className="text-xs text-text-light mb-2">
                Este es el primer mensaje que verán los clientes cuando inicien una conversación.
              </p>
              <textarea
                value={getConfigAgent.greetingMessage || ''}
                // onChange={(e) => setPersonalityConfig({ ...personalityConfig, greeting_message: e.target.value })}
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
                value={getConfigAgent.farewellMessage || ''}
                // onChange={(e) => setPersonalityConfig({ ...personalityConfig, farewell_message: e.target.value })}
                className="w-full h-20 p-3 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-dark mb-1">
                Estilo de comunicación
              </label>
              <select
                value={getConfigAgent.communicationStyle || 'friendly'}
                // onChange={(e) => setPersonalityConfig({ ...personalityConfig, communication_style: e.target.value })}
                className="w-full p-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
              >
                {communicationStyles.map(style => (
                  <option key={style.id} value={style.id}>{style.name}</option>
                ))}
              </select>
              <p className="text-xs text-text-light mt-1">
                El tono general que utilizará el asistente de IA durante las conversaciones.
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
                value={getConfigAgent.languageAgent || 'español'}
                // onChange={(e) => setPersonalityConfig({ ...personalityConfig, language: e.target.value })}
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

            <div className="pt-4">
              <Button
                className="w-full"
              // leftIcon={<Save size={16} />}
              // onClick={handleSavePersonalityConfig}
              // isLoading={saving}
              >
                Save Personality Settings
              </Button>
            </div>
          </div>
        </>
      ) : (
        <p>Error al cargar la pagina</p>
      )}
    </div>
  )

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {getConfigAgent ? (
        <>
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle>
                    Configuración del agente para <span>{getConfigAgent.nameOrganization}</span>
                  </CardTitle>
                  <div className="flex justify-center items-center space-x-2">
                    {/* <Button
                        variant="outline"
                        className="flex items-center cursor-pointer justify-center gap-2 border-2 px-4 py-2 rounded-full hover:bg-[#3e235e] hover:text-white focus:ring-0 focus:outline-none"
                      >
                        <LuHistory size={16} className="inline-block" />
                        <span className="leading-none ml-1">Historial</span>
                      </Button> */}

                    <Button
                      variant="outline"
                      className="flex items-center cursor-pointer justify-center gap-2 border-2 px-4 py-2 rounded-full hover:bg-[#3e235e] hover:text-white focus:ring-0 focus:outline-none"
                    >
                      <LuSave size={16} className="inline-block" />
                      <span className="leading-none ml-1">Guardar</span>
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="border-b border-gray-200">
                  <nav className="flex space-x-8">
                    {[
                      {
                        id: 'instructions',
                        label: 'Instructions',
                        icon: <LuMessageSquare size={16} />,
                      },
                      {
                        id: 'personality',
                        label: 'Personality',
                        icon: <LuPalette size={16} />,
                      },
                      {
                        id: 'functions',
                        label: 'Functions',
                        icon: <LuCode size={16} />,
                      },
                      {
                        id: 'parameters',
                        label: 'Parameters',
                        icon: <LuSparkles size={16} />,
                      },
                      {
                        id: 'apikeys',
                        label: 'API Keys',
                        icon: <LuKey size={16} />,
                      },
                    ].map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center py-3 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                          ? 'border-primary text-primary'
                          : 'border-transparent text-text-light hover:text-text-dark hover:border-gray-300'
                          }`}
                      >
                        <span className="mr-2">{tab.icon}</span>
                        {tab.label}
                      </button>
                    ))}
                  </nav>
                </div>

                <div className="mt-4">
                  {activeTab === 'instructions' && (
                    <div>
                      <p className="text-sm text-text-light mb-2">
                        Define las instrucciones básicas para todos los agentes del
                        restaurante. Estas instrucciones se aplicarán a todos los
                        agentes y se pueden personalizar para cada restaurante.
                      </p>
                      <textarea
                        value={getConfigAgent.instruction}
                        // onChange={(e) => setInstructionsValue(e.target.value)}
                        className="w-full h-80 p-3 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                      />
                    </div>
                  )}

                  {activeTab === 'personality' && renderPersonalityTab()}

                  {activeTab === 'functions' && (
                    <div>
                      <p className="text-sm text-text-light mb-4">
                        Configure llamadas de función que los agentes pueden usar
                        para interactuar con sus servicios de backend.
                      </p>

                      <div className="space-y-4">
                        {functionExamples.map((func, index) => (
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
                                  className="cursor-pointer hover:bg-[#3e235e] hover:text-white focus:ring-0 focus:outline-none"
                                >
                                  Editar
                                </Button>
                                <Button
                                  variant="outline"
                                  className="cursor-pointer hover:bg-[#3e235e] hover:text-white focus:ring-0 focus:outline-none"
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
                        ))}

                        <Button
                          variant="outline"
                          className="w-full cursor-pointer hover:bg-[#3e235e] hover:text-white focus:ring-0 focus:outline-none"
                        >
                          Agregar nueva función
                        </Button>
                      </div>
                    </div>
                  )}

                  {activeTab === 'parameters' && (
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
                            <span className="text-sm font-medium w-10">0.7</span>
                          </div>
                          <p className="text-xs text-text-light mt-1">
                            <span className="font-bold">
                              Controla la aleatoriedad:
                            </span>{' '}
                            los valores más bajos son más deterministas, los valores
                            más altos son más creativos.
                          </p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1">
                            Longitud máxima de respuesta
                          </label>
                          <Input
                            type="number"
                            defaultValue={1000}
                            className="w-full"
                          />
                          <p className="text-xs text-text-light mt-1">
                            Número máximo de tokens en la respuesta del agente.
                          </p>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-text-dark mb-1">
                            Umbral de transferencia humana
                          </label>
                          <div className="flex items-center">
                            <input
                              type="range"
                              min="0"
                              max="1"
                              step="0.05"
                              defaultValue="0.35"
                              className="w-full mr-3"
                            />
                            <span className="text-sm font-medium w-10">0.35</span>
                          </div>
                          <p className="text-xs text-text-light mt-1">
                            Umbral de confianza por debajo del cual el agente
                            sugerirá la transferencia a un humano.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === 'apikeys' && (
                    <Card>
                      <CardHeader>
                        <CardTitle>
                          API Key Configuration
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-text-light mb-4">
                          Configura las claves API para diferentes proveedores de IA en cada restaurante.
                          Cada restaurante puede tener sus propias claves API para el seguimiento del uso y la facturación.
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
                                {getConfigAgent?.nameOraganization || '?'}
                              </div>
                            )}
                            <h3 className="font-medium">
                              {getConfigAgent?.nameOrganization || 'Unknown Restaurant'}
                            </h3>
                          </div>
                          <p className="text-sm text-text-light">
                            {getConfigAgent?.address || 'Address not available'}
                          </p>
                        </div>

                        <div className='space-y-6'>
                          <div className="flex flex-col space-y-2">
                            <div className="flex items-center justify-between mb-1">
                              <label className="text-sm font-medium text-text-dark">
                                {getConfigAgent.provider} API Key
                              </label>
                            </div>

                            <div className="flex">
                              <div className="relative flex-1">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                  <LuKey size={16} className="text-gray-400" />
                                </div>
                                <input
                                  type={showKey ? "text" : "password"}
                                  value={getConfigAgent.apiKey}
                                  // onChange={(e) => setApiKey(e.target.value)}
                                  // placeholder={`Enter ${providerName} API key`}
                                  className="pl-10 pr-10 py-2 w-full border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-light focus:border-transparent"
                                  // disabled={loading}
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowKey(!showKey)}
                                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                                >
                                  {showKey ? <LuEyeOff size={16} className="text-gray-400" /> : <LuEye size={16} className="text-gray-400" />}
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
                              {getConfigAgent.provider === 'openai' ?
                                'Get your API key from OpenAI dashboard' :
                                getConfigAgent.provider === 'anthropic' ?
                                  'Get your API key from Anthropic Console' :
                                  `Enter your ${getConfigAgent.provider} API key`}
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
                    <Button
                      variant="outline"
                      className="cursor-pointer hover:bg-[#3e235e] hover:text-white focus:ring-0 focus:outline-none"
                    >
                      Probar Agente
                    </Button>
                  </div>
                  <p className="text-xs text-text-light">
                    <span className="font-bold">Última actualización:</span> 
                    hace 2 horas por el usuario administrador
                  </p>
                </div>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Agente {getConfigAgent.nameAgent}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 rounded-md p-4 h-64 mb-4 overflow-y-auto">
                  <div className="flex items-start mb-4">
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 mr-3">
                      U
                    </div>
                    <div className="bg-white rounded-lg p-3 shadow-sm max-w-[80%]">
                      <p className="text-sm">
                        Hello, I'd like to make a reservation for 4 people tomorrow
                        at 8pm.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start mb-4 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white ml-3">
                      AI
                    </div>
                    <div className="bg-primary-light/10 rounded-lg p-3 shadow-sm max-w-[80%]">
                      <p className="text-sm">
                        I'd be happy to help you with a reservation for 4 people
                        tomorrow at 8:00 PM. Let me check if we have availability
                        for that time.
                      </p>
                      <div className="mt-2 p-2 bg-gray-100 rounded text-xs font-mono">
                        Function called: check_reservation_availability(date:
                        "2023-07-16", time: "20:00", party_size: 4)
                      </div>
                      <p className="text-sm mt-2">
                        Great news! We do have availability for 4 people tomorrow at
                        8:00 PM. Would you like me to make this reservation for you?
                        I'll just need your name and contact number.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex">
                  <input
                    type="text"
                    placeholder="Ecribe un mensaje..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent"
                  />
                  <Button
                    variant="outline"
                    className="px-3 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-transparent"
                  >
                    Send
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Model Selection</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-text-light mb-4">
                  Select the default AI model for all agents. This can be overridden
                  per restaurant.
                </p>

                <div className="space-y-3">
                  {models.map((model) => (
                    <div
                      key={model.id}
                      onClick={() => setSelectedModel(model.id)}
                      className={`p-3 border rounded-md cursor-pointer transition-colors ${selectedModel === model.id
                        ? 'border-primary bg-primary-light/10'
                        : 'border-gray-200 hover:bg-gray-50'
                        }`}
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center">
                          <LuCpu
                            size={18}
                            className={
                              selectedModel === model.id
                                ? 'text-primary'
                                : 'text-gray-400'
                            }
                          />
                          <span className="ml-2 font-medium">{model.name}</span>
                        </div>
                        {selectedModel === model.id && (
                          <Badge variant="primary">Selected</Badge>
                        )}
                      </div>
                      <div className="mt-2 flex items-center text-xs text-text-light">
                        <span className="mr-3">Provider: {model.provider}</span>
                        <span className="mr-3">Context: {model.tokens}</span>
                        <span>Cost: {model.cost}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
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
            </Card>
          </div>
        </>

      ) : (
        <p>No hay configuración disponible.</p>
      )}
    </div>
  )
}
