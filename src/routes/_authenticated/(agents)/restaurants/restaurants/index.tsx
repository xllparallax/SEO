import { createFileRoute } from "@tanstack/react-router";
import {
  LuPlus,
  LuSearch,
  LuFilter,
  LuSlidersHorizontal,
} from "react-icons/lu";
import { Button } from "../../../../../components/ui/button";
// import { restaurants } from "../../../data/mockData";
// import RestaurantCard from "../../../components/restaurants/RestaurantCard";
// import { useState } from "react";

export const Route = createFileRoute(
  "/_authenticated/(agents)/restaurants/restaurants/"
)({
  component: RouteComponent,
});

function RouteComponent() {
  // const [statusFilter, setStatusFilter] = useState<string>("all");
  // const [searchTerm, setSearchTerm] = useState("");

  // const filteredRestaurants = restaurants.filter((restaurant) => {
  //   const matchesSearch =
  //     restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
  //     restaurant.address.toLowerCase().includes(searchTerm.toLowerCase());

  //   const matchesStatus =
  //     statusFilter === "all" || restaurant.status === statusFilter;
  //   restaurant.address.toLowerCase().includes(searchTerm.toLowerCase());

  //   return matchesSearch && matchesStatus;
  // });

  // const handleViewRestaurant = () => {};

  return (
    <>
      <div className="flex flex-col items-center justify-center mb-6 lg:flex-row lg:justify-between">
        <div className="flex flex-col items-center sm:flex-col sm:items-start">
          <h1 className="text-2xl font-semibold">Restaurantes</h1>
          <p className="text-gray-500 text-center">
            Gestionar todos los espacios de trabajo del restaurante
          </p>
        </div>
        <Button className="group inline-block rounded-lg bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 p-[2px] focus:ring-3 focus:outline-none mt-4 sm:mt-0">
          <span className="flex items-center justify-center gap-2 rounded-md bg-white px-8 py-2 text-sm font-semibold text-black group-hover:bg-transparent hover:text-white leading-none">
            <LuPlus size={16} className="inline-block" />
            Crear Restaurante
          </span>
        </Button>
      </div>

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
        {/* {filteredRestaurants.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <p className="text-text-light">
              No se encontraron restaurantes que coincidan con tus criterios
            </p>
          </div>
        ) : (
          filteredRestaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onView={handleViewRestaurant}
            />
          ))
        )} */}
      </div>
    </>
  );
}
