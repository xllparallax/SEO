import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import axios from "axios";
import { Agent, Provider, Restaurant } from "../../../../types";
import { OrganizationCard } from "../../../../components/restaurants/OrganizationCard";
import { authClient } from "../../../../../lib/auth-client";
import { Button } from "../../../../components/ui/button";
import { LuPlus, LuX } from "react-icons/lu";
import restLoading from "../../../../../public/restaurants-loading.svg"
import { useAuth } from "../../../../auth";

export const Route = createFileRoute("/_authenticated/(agents)/restaurants/")({
  component: RouteComponent,
});

function RouteComponent() {
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";

  // const { data } = authClient.useSession()
  const { data } = useAuth()

  const [sessionReady, setSessionReady] = useState(false);

  const [agents, setAgents] = useState<Agent[]>([])
  const [loading, setLoading] = useState(true)
  const [isOpen, setIsOpen] = useState(false)
  const [providers, setProviders] = useState<Provider[]>([])
  const [organizations, setOrganizations] = useState<Restaurant[]>([])
  const [selectedProvider, setSelectedProvider] = useState('')
  const [selectedModel, setSelectedModel] = useState('')
  const [selectedOrganization, setSelectedOrganization] = useState('')
  const [isAddingProvider, setIsAddingProvider] = useState(false)

  const [formData, setFormData] = useState({
    provider: '',
    model: '',
  })

  const [formAngetData, setFormAgentData] = useState({
    nameAgent: '',
    organizationId: '',
    provider: '',
    model: '',
  })

  const role = data?.user?.role
  const agentId = data?.session?.activeAgentId

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const navigate = useNavigate()

  const openModal = () => setIsOpen(true)
  const closeModal = () => {
    setIsOpen(false)
    setIsAddingProvider(false)
  }

  const handleCreateProvider = async () => {
    if (!formData.provider || !formData.model) {
      alert('Todos los campos son obligatorios')
      return
    }

    try {
      const response = await axios.post(
        `${URL}/agents/create/provider`,
        formData,
      )
      setProviders([...providers, response.data])
      setFormData({ provider: '', model: '' })
      setIsAddingProvider(false)
      console.log()
      alert('Proveedor creado con éxito!')
    } catch (error) {
      console.error('Error al crear proveedor:', error)
    }
  }

  const handleCreateAgent = async () => {
    const { nameAgent, organizationId, provider, model } = formAngetData

    if (!nameAgent || !organizationId || !provider || !model) {
      alert('Por favor, completa todos los campos obligatorios.')
      return
    }

    try {
      const response = await axios.post(
        `${URL}/agents`,
        formAngetData,
      )
      console.log('Agente creado:', response.data)

      setAgents([...agents, response.data]) // actualiza la lista
      closeModal() // cierra el modal
      alert('Agente creado exitosamente 🎉')
    } catch (error) {
      console.error('Error al crear agente:', error)
      alert('Hubo un error al crear el agente ❌')
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [agentsRes, providersRes, organizationRes] = await Promise.all([
          axios.get(`${URL}/agents`),
          axios.get(`${URL}/agents/all/provider`),
          axios.get(`${URL}/agents/all/restaurant`),
        ])

        setAgents(agentsRes.data)
        setProviders(providersRes.data)
        console.log(providersRes.data)
        setOrganizations(organizationRes.data)
      } catch (error) {
        console.error('Error cargando datos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleProviderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const providerId = e.target.value
    setSelectedProvider(providerId)

    const selected = providers.find((p) => p.id === providerId)
    const providerName = selected?.provider || ''
    const modelName = selected?.models || ''

    setSelectedModel(modelName)

    setFormAgentData((prev) => ({
      ...prev,
      provider: providerName,
      model: modelName,
    }))
  }

  const handleViewAgent = (agentId: string) => {
    navigate({ to: `/restaurants/agents/${agentId}/config` })
  }

  useEffect(() => {
    if (data) setSessionReady(true);
  }, [data])

  useEffect(() => {
    if (role === 'user') {
      if (agentId) {
        navigate({ to: `/restaurants/agents/${agentId}/config` })
      }
    }
  }, [role, agentId, navigate])

  if (role === 'user' && !agentId) {
    return (
      <div className="w-full flex flex-col items-center justify-center h-[70vh] text-center px-4">
        <h2 className="text-xl font-semibold text-text-dark mb-2">
          Aún no tienes un agente asignado
        </h2>
        <p className="text-sm text-text-light">
          Por favor, espera a que un administrador te asigne un agente para poder configurar y usar los servicios de IA.
        </p>
      </div>
    )
  }

  if (!sessionReady) {
    return (
      <div className="flex justify-center items-center h-screen">
        <img
          src={restLoading}
          alt="Cargando menú..."
          className="w-36 h-36 animate-spin"
          style={{ animationDuration: '3s' }}
          draggable="false"
        />
      </div>
    );
  }

  return (
    <>
      <div className=" p-6">
        <div className="flex flex-col items-center justify-center mb-6 lg:flex-row lg:justify-between">
          <div className="flex flex-col items-center sm:flex-col sm:items-start">
            <h1 className="text-2xl font-semibold">Configuración de Agentes</h1>
            <p className="text-gray-500 text-center">
              Gestiona los agentes de IA registrados
            </p>
          </div>
          <Button
            onClick={openModal}
            className="group inline-block rounded-lg bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-[2px] focus:ring-3 focus:outline-none mt-4 sm:mt-0"
          >
            <span className="flex items-center justify-center gap-2 rounded-md bg-white px-8 py-2 text-sm font-semibold text-black group-hover:bg-transparent hover:text-white leading-none">
              <LuPlus size={16} className="inline-block" />
              Crear agente
            </span>
          </Button>
        </div>

        {isOpen && (
          <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg shadow-lg w-full max-w-3xl p-6 relative z-50">
              {/* Botón Cerrar */}
              <button
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900"
                onClick={closeModal}
              >
                <LuX size={20} />
              </button>

              <h2 className="text-xl font-semibold mb-4 text-center">
                Crear nuevo agente
              </h2>

              <input
                type="text"
                name="nameAgent"
                value={formAngetData.nameAgent}
                onChange={(e) =>
                  setFormAgentData({
                    ...formAngetData,
                    nameAgent: e.target.value,
                  })
                }
                placeholder="Nombre del agente"
                className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              {/* Grid de 2 columnas */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                {/* Columna 1: Proveedor */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Seleccionar Proveedor
                  </label>

                  <select
                    value={selectedProvider}
                    onChange={handleProviderChange}
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="">Seleccione un proveedor</option>
                    {providers.map((provider, index) => (
                      <option
                        key={provider.id ? provider.id : `provider-${index}`}
                        value={provider.id}
                      >
                        {provider.provider}
                      </option>
                    ))}
                  </select>

                  {selectedModel && (
                    <span className="block mt-1 text-sm text-gray-500">
                      Modelo: {selectedModel}
                    </span>
                  )}

                  <button
                    className="mt-2 w-full cursor-pointer bg-gray-200 hover:bg-[#3e235e] hover:text-white px-4 py-2 rounded-md"
                    onClick={() => setIsAddingProvider(!isAddingProvider)}
                  >
                    {isAddingProvider ? 'Cancelar' : 'Crear Proveedor'}
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Asignar Organización
                  </label>
                  <select
                    value={selectedOrganization}
                    onChange={(e) => {
                      const value = e.target.value
                      setSelectedOrganization(value)
                      setFormAgentData((prev) => ({
                        ...prev,
                        organizationId: value,
                      }))
                    }}
                    className="w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="">Seleccione una organización</option>
                    {organizations.map((org) => (
                      <option
                        key={org.organizationId}
                        value={org.organizationId}
                      >
                        {org.nameOrganization}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {isAddingProvider && (
                <div className="mb-4 p-4 border border-gray-300 rounded-md bg-gray-50">
                  <input
                    type="text"
                    name="provider"
                    placeholder="Nuevo proveedor"
                    value={formData.provider}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md p-2 mb-2 outline-none"
                  />
                  <input
                    type="text"
                    name="model"
                    placeholder="Modelo"
                    value={formData.model}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-md p-2 mb-2 outline-none"
                  />
                  <button
                    className="w-full bg-gray-200 hover:bg-[#3e235e] hover:text-white px-4 py-2 rounded-md"
                    onClick={handleCreateProvider}
                  >
                    Guardar Proveedor
                  </button>
                </div>
              )}

              <div className="flex justify-end gap-2 mt-4">
                <Button
                  onClick={closeModal}
                  className="bg-gray-200 text-black hover:bg-gray-300 px-4 py-2 rounded-md"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleCreateAgent}
                  className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 px-4 py-2 rounded-md cursor-pointer"
                >
                  Crear
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <div className="col-span-full flex flex-col items-center justify-center py-16">
              {/* <p className="text-text-light">Cargando agentes...</p> */}
              <img
                src={restLoading}
                alt="Cargando menú..."
                className="w-36 h-36 animate-spin"
                style={{ animationDuration: '3s' }}
                draggable="false"
              />
            </div>
          ) : agents.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-text-light">
                No se encontraron agentes disponibles
              </p>
            </div>
          ) : (
            agents.map((agent) => (
              <OrganizationCard
                key={agent.agentId}
                agent={agent}
                onView={handleViewAgent}
              />
            ))
          )}
        </div>
      </div>
    </>
  )
}
