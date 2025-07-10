import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Restaurant } from "../../../../../types";
import axios from "axios";
import { Button } from "../../../../../components/ui/button";
import {
  LuFilter,
  LuPlus,
  LuSearch,
  LuSlidersHorizontal,
  LuX,
} from "react-icons/lu";
import RestaurantCard from "../../../../../components/restaurants/RestaurantsCard"; 
import { Section } from "../../../../../components/ui/section";
export const Route = createFileRoute(
  "/_authenticated/(agents)/restaurants/restaurants/"
)({
  component: RouteComponent,
});

function RouteComponent() {
   
  const URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000";
  
  const [searchTerm, setSearchTerm] = useState('')
  const [restaurant, setRestaurant] = useState<Restaurant[]>([])
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    nameOrganization: "",
    address: ""
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleCreateRestaurant = async () => {
    if (!formData.nameOrganization || !formData.address) {
      alert("Todos los campos son obligatorios");
      return;
    }

    try {
      const response = await axios.post(`${URL}/agents/create/restaurant`, formData);
      setRestaurant([...restaurant, response.data]);
      setFormData({ nameOrganization: "", address: "" });
      // setIsAddingProvider(false);
      console.log()
      alert("Proveedor creado con éxito!");
    } catch (error) {
      console.error("Error al crear proveedor:", error);
    }
  }

  const openModal = () => setIsOpen(true);
  const closeModal = () => {
    setIsOpen(false);
    // setIsAddingProvider(false);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [restRes] = await Promise.all([
          axios.get(`${URL}/agents/all/restaurant`),
        ]);

        console.log(restRes.data)
        setRestaurant(restRes.data);
        // setProviders(providersRes.data);
      } catch (error) {
        console.error("Error cargando datos:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filteredRestaurants = (restaurant || []).filter((restaurant) => {
    const matchesSearch =
      restaurant.nameOrganization?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      restaurant.address?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === 'all' || restaurant.status === statusFilter

    return matchesSearch && matchesStatus
  })


  const handleViewRestaurant = () => { }

  return (
    <Section>
      <div className="flex-1 flex flex-col h-full overflow-y-auto gap-4">

        <div className="flex flex-col items-center justify-center mb-6 lg:flex-row lg:justify-between">
          <div className="flex flex-col items-center sm:flex-col sm:items-start">
            <h1 className="text-2xl font-semibold dark:text-white">Restaurantes</h1>
            <p className="text-gray-500 dark:text-gray-400 text-center">
              Gestionar todos los espacios de trabajo del restaurante
            </p>
          </div>
          <Button
            onClick={openModal}
            className="group inline-block rounded-lg bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-[2px] focus:ring-3 focus:outline-none mt-4 sm:mt-0">
            <span className="flex items-center justify-center gap-2 rounded-md bg-white px-8 py-2 text-sm font-semibold text-black group-hover:bg-transparent hover:text-white leading-none">
              <LuPlus size={16} className="inline-block" />
              Crear Restaurante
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
                Crear Restaurante
              </h2>

              <input
                type="text"
                name="nameOrganization"
                value={formData.nameOrganization}
                onChange={handleChange}
                placeholder="Nombre del restaurante"
                className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Direccion del restaurante"
                className="w-full border border-gray-300 rounded-md p-2 mb-4 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <div className="flex justify-end gap-2 mt-4">
                <Button
                  onClick={closeModal}
                  className="bg-gray-200 text-black hover:bg-gray-300 px-4 py-2 rounded-md"
                >
                  Cancelar
                </Button>
                <Button
                  onClick={handleCreateRestaurant}
                  className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 px-4 py-2 rounded-md cursor-pointer"
                >
                  Crear
                </Button>
              </div>

            </div>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-stretch">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <LuSearch size={18} className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar restaurantes..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2 sm:gap-4 justify-between sm:justify-start">
              <div className="relative">
                <select className="appearance-none block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md leading-5 bg-white focus:outline-none focus:ring-2 focus:ring-primary-light focus:border-primary-light sm:text-sm">
                  <option value="all">Todos los estados</option>
                  <option value="active">Activo</option>
                  <option value="inactive">Inactivo</option>
                  <option value="pending">Pendiente</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <LuFilter size={18} className="text-gray-400" />
                </div>
              </div>

              <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition sm:px-4">
                <LuSlidersHorizontal size={18} />
                <span className="hidden sm:inline">Mas Filtros</span>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRestaurants.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-text-light">
                No se encontraron restaurantes que coincidan con tus criterios
              </p>
            </div>
          ) : (
            filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.organizationId}
                restaurant={restaurant}
                onView={handleViewRestaurant}
              />
            ))
          )}
        </div>

      </div>
    </Section>
  );
}