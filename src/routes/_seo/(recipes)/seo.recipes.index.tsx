import { createFileRoute } from "@tanstack/react-router";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  ShoppingCart,
  Clock,
  Users,
} from "lucide-react";

export const Route = createFileRoute("/_seo/(recipes)/seo/recipes/")({
  component: RouteComponent,
});

function RouteComponent() {
  const recipes = [
    {
      id: 1,
      name: "Pasta Carbonara",
      category: "Platos Principales",
      products: 6,
      views: "2.4K",
      createdAt: "2023-09-10",
    },
    {
      id: 2,
      name: "Ensalada César",
      category: "Ensaladas",
      products: 8,
      views: "1.8K",
      createdAt: "2023-09-08",
    },
    {
      id: 3,
      name: "Tarta de Manzana",
      category: "Postres",
      products: 7,
      views: "3.2K",
      createdAt: "2023-09-05",
    },
    {
      id: 4,
      name: "Risotto de Champiñones",
      category: "Platos Principales",
      products: 9,
      views: "1.5K",
      createdAt: "2023-09-03",
    },
  ];

  const popularRecipes = [
    { name: "Tarta de Manzana", views: "3.2K" },
    { name: "Pasta Carbonara", views: "2.4K" },
    { name: "Ensalada César", views: "1.8K" },
  ];

  return (
    <div className="p-6 w-full">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Recetas</h1>
        <button className="px-4 py-2 bg-indigo-600 rounded-lg text-sm font-medium text-white hover:bg-indigo-700 flex items-center">
          <Plus size={16} className="mr-2" />
          Nueva Receta
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
          <div className="p-3 bg-indigo-100 rounded-full mr-4">
            <ShoppingCart size={24} className="text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">
              Total de Productos
            </p>
            <p className="text-2xl font-bold">124</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
          <div className="p-3 bg-green-100 rounded-full mr-4">
            <Clock size={24} className="text-green-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Recetas Creadas</p>
            <p className="text-2xl font-bold">28</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 flex items-center">
          <div className="p-3 bg-amber-100 rounded-full mr-4">
            <Users size={24} className="text-amber-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-500">Visitas Totales</p>
            <p className="text-2xl font-bold">45.2K</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-100 mb-6">
        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-semibold">Todas las Recetas</h2>
          <div className="flex space-x-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar recetas..."
                className="pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 w-64"
              />
              <Search
                size={16}
                className="absolute left-3 top-2.5 text-gray-400"
              />
            </div>
            <button className="p-2 border border-gray-300 rounded-lg text-gray-500 hover:bg-gray-50">
              <Filter size={16} />
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Nombre
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Categoría
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Productos
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Visitas
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Fecha de Creación
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {recipes.map((recipe) => (
                <tr key={recipe.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {recipe.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">
                      {recipe.category}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {recipe.products}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {recipe.views}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {recipe.createdAt}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <div className="flex justify-end space-x-2">
                      <button className="p-1 text-gray-500 hover:text-indigo-600">
                        <Eye size={16} />
                      </button>
                      <button className="p-1 text-gray-500 hover:text-indigo-600">
                        <Edit size={16} />
                      </button>
                      <button className="p-1 text-gray-500 hover:text-red-600">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Mostrando <span className="font-medium">4</span> de{" "}
            <span className="font-medium">28</span> recetas
          </div>
          <div className="flex space-x-2">
            <button
              className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50"
              disabled
            >
              Anterior
            </button>
            <button className="px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 hover:bg-gray-50">
              Siguiente
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
        <h2 className="text-lg font-semibold mb-4">Recetas Populares</h2>
        <div className="space-y-4">
          {popularRecipes.map((recipe, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
            >
              <div className="flex items-center">
                <div className="bg-gray-100 w-10 h-10 rounded-full flex items-center justify-center mr-3">
                  {index + 1}
                </div>
                <span className="font-medium">{recipe.name}</span>
              </div>
              <div className="flex items-center text-gray-500">
                <Eye size={16} className="mr-1" />
                {recipe.views}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-100">
          <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
            Ver todas las estadísticas
          </button>
        </div>
      </div>
    </div>
  );
}
