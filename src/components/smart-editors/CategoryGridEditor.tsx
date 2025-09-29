import { useState, useEffect } from "react";
import { Search, Plus, X, GripVertical, Tag, Grid } from "lucide-react";
import type { CategoryGrid } from "../../types/smart-components";

interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  slug: string;
}

interface CategoryGridEditorProps {
  component: CategoryGrid;
  onUpdate: (updatedComponent: CategoryGrid) => void;
}

export default function CategoryGridEditor({
  component,
  onUpdate,
}: CategoryGridEditorProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [availableCategories, setAvailableCategories] = useState<Category[]>(
    []
  );
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Cargar categorías disponibles (mock data por ahora)
  useEffect(() => {
    const loadCategories = async () => {
      setIsLoading(true);

      // Mock data - reemplazar con llamada real a API
      const mockCategories: Category[] = [
        {
          id: "cat-smartphones",
          name: "Smartphones",
          description: "Los mejores smartphones del mercado",
          image:
            "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop",
          productCount: 25,
          slug: "smartphones",
        },
        {
          id: "cat-laptops",
          name: "Laptops",
          description: "Laptops para trabajo y gaming",
          image:
            "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=300&h=300&fit=crop",
          productCount: 18,
          slug: "laptops",
        },
        {
          id: "cat-tablets",
          name: "Tablets",
          description: "Tablets y iPads para productividad",
          image:
            "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=300&fit=crop",
          productCount: 12,
          slug: "tablets",
        },
        {
          id: "cat-audio",
          name: "Audio",
          description: "Auriculares, altavoces y audio profesional",
          image:
            "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=300&h=300&fit=crop",
          productCount: 30,
          slug: "audio",
        },
        {
          id: "cat-wearables",
          name: "Wearables",
          description: "Smartwatches y dispositivos portátiles",
          image:
            "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=300&h=300&fit=crop",
          productCount: 15,
          slug: "wearables",
        },
        {
          id: "cat-accesorios",
          name: "Accesorios",
          description: "Fundas, cargadores y accesorios",
          image:
            "https://images.unsplash.com/photo-1511707171638-5f897ac02da5?w=300&h=300&fit=crop",
          productCount: 45,
          slug: "accesorios",
        },
        {
          id: "cat-gaming",
          name: "Gaming",
          description: "Equipos y accesorios para gaming",
          image:
            "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=300&h=300&fit=crop",
          productCount: 22,
          slug: "gaming",
        },
        {
          id: "cat-home",
          name: "Smart Home",
          description: "Dispositivos para hogar inteligente",
          image:
            "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop",
          productCount: 20,
          slug: "smart-home",
        },
      ];

      setAvailableCategories(mockCategories);

      // Cargar categorías seleccionadas
      const selected = mockCategories.filter((c) =>
        component.props.selectedCategories.includes(c.id)
      );
      setSelectedCategories(selected);

      setIsLoading(false);
    };

    loadCategories();
  }, [component.props.selectedCategories]);

  // Actualizar componente cuando cambian las props
  const updateComponent = (updates: Partial<CategoryGrid["props"]>) => {
    onUpdate({
      ...component,
      props: {
        ...component.props,
        ...updates,
      },
    });
  };

  // Agregar categoría a la selección
  const addCategory = (category: Category) => {
    if (selectedCategories.length >= component.props.maxCategories) {
      alert(`Máximo ${component.props.maxCategories} categorías permitidas`);
      return;
    }

    const newSelected = [...selectedCategories, category];
    setSelectedCategories(newSelected);
    updateComponent({
      selectedCategories: newSelected.map((c) => c.id),
    });
  };

  // Remover categoría de la selección
  const removeCategory = (categoryId: string) => {
    const newSelected = selectedCategories.filter((c) => c.id !== categoryId);
    setSelectedCategories(newSelected);
    updateComponent({
      selectedCategories: newSelected.map((c) => c.id),
    });
  };

  // Reordenar categorías (función para futura implementación de drag & drop)
  // const moveCategory = (fromIndex: number, toIndex: number) => {
  //   const newSelected = [...selectedCategories];
  //   const [movedCategory] = newSelected.splice(fromIndex, 1);
  //   newSelected.splice(toIndex, 0, movedCategory);

  //   setSelectedCategories(newSelected);
  //   updateComponent({
  //     selectedCategories: newSelected.map((c) => c.id),
  //   });
  // };

  // Filtrar categorías disponibles
  const filteredCategories = availableCategories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      !selectedCategories.some((selected) => selected.id === category.id)
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900">
          Editor de Grid de Categorías
        </h3>
        <div className="text-sm text-gray-500">
          {selectedCategories.length}/{component.props.maxCategories} categorías
        </div>
      </div>

      {/* Configuración Básica */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Título del Grid
          </label>
          <input
            type="text"
            value={component.props.title}
            onChange={(e) => updateComponent({ title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: Categorías Destacadas"
          />
        </div>

        {/* Configuración */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Máximo Categorías
          </label>
          <input
            type="number"
            min="1"
            max="20"
            value={component.props.maxCategories}
            onChange={(e) =>
              updateComponent({
                maxCategories: parseInt(e.target.value),
              })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Opciones de Visualización */}
        <div className="flex gap-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={component.props.showDescription}
              onChange={(e) =>
                updateComponent({ showDescription: e.target.checked })
              }
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Mostrar descripción</span>
          </label>

          <label className="flex items-center">
            <input
              type="checkbox"
              checked={component.props.showProductCount}
              onChange={(e) =>
                updateComponent({ showProductCount: e.target.checked })
              }
              className="mr-2"
            />
            <span className="text-sm text-gray-700">
              Mostrar cantidad de productos
            </span>
          </label>
        </div>
      </div>

      {/* Categorías Seleccionadas */}
      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">
          Categorías Seleccionadas
        </h4>

        {selectedCategories.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No hay categorías seleccionadas
          </div>
        ) : (
          <div className="space-y-2">
            {selectedCategories.map((category) => (
              <div
                key={category.id}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-md"
              >
                <GripVertical className="h-4 w-4 text-gray-400 cursor-move" />

                <img
                  src={category.image}
                  alt={category.name}
                  className="w-12 h-12 object-cover rounded"
                />

                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {category.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {category.productCount} productos
                  </div>
                </div>

                <button
                  onClick={() => removeCategory(category.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Selector de Categorías */}
      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">
          Agregar Categorías
        </h4>

        {/* Búsqueda */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar categorías..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Lista de Categorías Disponibles */}
        <div className="max-h-64 overflow-y-auto space-y-2">
          {isLoading ? (
            <div className="text-center py-4 text-gray-500">
              Cargando categorías...
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="text-center py-4 text-gray-500">
              No se encontraron categorías
            </div>
          ) : (
            filteredCategories.map((category) => (
              <div
                key={category.id}
                className="flex items-center gap-3 p-3 border border-gray-200 rounded-md hover:bg-gray-50"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-10 h-10 object-cover rounded"
                />

                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {category.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {category.description} • {category.productCount} productos
                  </div>
                </div>

                <button
                  onClick={() => addCategory(category)}
                  disabled={
                    selectedCategories.length >= component.props.maxCategories
                  }
                  className="flex items-center gap-1 px-3 py-1 text-sm bg-blue-500 text-white rounded hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <Plus className="h-3 w-3" />
                  Agregar
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Vista Previa del Grid */}
      <div>
        <h4 className="text-md font-medium text-gray-900 mb-3">
          Vista Previa del Grid
        </h4>

        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 p-3 border-b border-gray-200">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Grid className="h-4 w-4" />
              Vista Previa del Grid
            </div>
          </div>

          <div className="p-4">
            {component.props.title && (
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {component.props.title}
              </h3>
            )}

            {selectedCategories.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Tag className="h-12 w-12 mx-auto mb-3 text-gray-400" />
                <p>No hay categorías para mostrar</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-4">
                {selectedCategories.map((category) => (
                  <div
                    key={category.id}
                    className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-24 object-cover"
                    />
                    <div className="p-3">
                      <h4 className="font-medium text-gray-900 mb-1">
                        {category.name}
                      </h4>
                      {component.props.showDescription && (
                        <p className="text-sm text-gray-600 mb-2">
                          {category.description}
                        </p>
                      )}
                      {component.props.showProductCount && (
                        <p className="text-xs text-gray-500">
                          {category.productCount} productos
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
