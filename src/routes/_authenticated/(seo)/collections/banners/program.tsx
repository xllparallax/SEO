/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable react-hooks/exhaustive-deps */
import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Calendar,
  Save,
  Image as ImageIcon,
  X,
  Search,
  ChevronRight,
  Star,
  Clock,
  Info,
  LayoutGrid,
} from "lucide-react";

export const Route = createFileRoute(
  "/_authenticated/(seo)/collections/banners/program"
)({
  component: BannerAssignmentPage,
});

interface Collection {
  id: number;
  name: string;
  category: string;
  subcategory: string;
  status: string;
}

interface Category {
  id: number;
  name: string;
  subcategories: {
    id: number;
    name: string;
  }[];
}

function BannerAssignmentPage() {
  const id = useParams({
    from: "/_authenticated/(seo)/collections/banners/program",
  });
  // const navigate = useNavigate();
  const isEditing = Boolean(id);

  // Form state
  const [name, setName] = useState("");
  const [bannerType, setBannerType] = useState<"generic" | "sponsored">(
    "generic"
  );
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [assignmentType, setAssignmentType] = useState<"category" | "manual">(
    "category"
  );
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [selectedCollections, setSelectedCollections] = useState<number[]>([]);
  const [image, setImage] = useState<string | null>(null);
  const [, setImageFile] = useState<File | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPromotionOptions, setShowPromotionOptions] = useState(false);
  const [position, setPosition] = useState<"top" | "bottom">("top");
  const [priority, setPriority] = useState<number>(1);

  // Mock data for categories
  const categories: Category[] = [
    {
      id: 1,
      name: "Electrónica",
      subcategories: [
        { id: 11, name: "TV y Video" },
        { id: 12, name: "Audio" },
        { id: 13, name: "Smartphones" },
      ],
    },
    {
      id: 2,
      name: "Moda",
      subcategories: [
        { id: 21, name: "Ropa de Verano" },
        { id: 22, name: "Calzado" },
        { id: 23, name: "Accesorios" },
      ],
    },
    {
      id: 3,
      name: "Hogar",
      subcategories: [
        { id: 31, name: "Muebles" },
        { id: 32, name: "Decoración" },
        { id: 33, name: "Electrodomésticos" },
      ],
    },
  ];

  // Mock data for collections
  const collections: Collection[] = [
    {
      id: 1,
      name: "Televisores LG",
      category: "Electrónica",
      subcategory: "TV y Video",
      status: "publicado",
    },
    {
      id: 2,
      name: "Smartphones 2025",
      category: "Electrónica",
      subcategory: "Smartphones",
      status: "publicado",
    },
    {
      id: 3,
      name: "Moda Verano",
      category: "Moda",
      subcategory: "Ropa de Verano",
      status: "publicado",
    },
    {
      id: 4,
      name: "Zapatos Deportivos",
      category: "Moda",
      subcategory: "Calzado",
      status: "publicado",
    },
    {
      id: 5,
      name: "Relojes Premium",
      category: "Moda",
      subcategory: "Accesorios",
      status: "publicado",
    },
    {
      id: 6,
      name: "Sofás y Sillones",
      category: "Hogar",
      subcategory: "Muebles",
      status: "pendiente",
    },
    {
      id: 7,
      name: "Iluminación LED",
      category: "Hogar",
      subcategory: "Decoración",
      status: "publicado",
    },
    {
      id: 8,
      name: "Refrigeradores",
      category: "Hogar",
      subcategory: "Electrodomésticos",
      status: "publicado",
    },
  ];

  // Mock banner data for editing
  const mockBanner = {
    id: 1,
    name: "Promoción Verano 2025",
    type: "generic",
    startDate: "2025-06-01",
    endDate: "2025-08-31",
    assignmentType: "category",
    categories: [2],
    collections: [],
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=60",
    position: "top",
    priority: 1,
  };

  // Load banner data if editing
  useEffect(() => {
    if (isEditing && id) {
      // In a real app, you would fetch the banner data from the server
      // Here we're using mock data
      setName(mockBanner.name);
      setBannerType(mockBanner.type as "generic" | "sponsored");
      setStartDate(mockBanner.startDate);
      setEndDate(mockBanner.endDate);
      setAssignmentType(mockBanner.assignmentType as "category" | "manual");
      setSelectedCategories(mockBanner.categories);
      setSelectedCollections(mockBanner.collections);
      setImage(mockBanner.image);
      setPosition(mockBanner.position as "top" | "bottom");
      setPriority(mockBanner.priority);
    } else {
      // Set default dates if creating a new banner
      const today = new Date();
      const nextMonth = new Date();
      nextMonth.setMonth(today.getMonth() + 1);

      setStartDate(today.toISOString().split("T")[0]);
      setEndDate(nextMonth.toISOString().split("T")[0]);
    }
  }, [id, isEditing]);

  // Handle image selection
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);

      // Create a preview URL
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          setImage(reader.result);
        }
      };
      reader.readAsDataURL(file);

      // Clear any previous error
      if (errors.image) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors.image;
          return newErrors;
        });
      }
    }
  };

  // Toggle category selection
  const toggleCategory = (categoryId: number) => {
    setSelectedCategories((prev) => {
      if (prev.includes(categoryId)) {
        return prev.filter((id) => id !== categoryId);
      } else {
        return [...prev, categoryId];
      }
    });
  };

  // Toggle collection selection
  const toggleCollection = (collectionId: number) => {
    setSelectedCollections((prev) => {
      if (prev.includes(collectionId)) {
        return prev.filter((id) => id !== collectionId);
      } else {
        return [...prev, collectionId];
      }
    });
  };

  // Filter collections based on search term
  const filteredCollections = collections.filter((collection) => {
    return (
      collection.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      collection.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      collection.subcategory.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = "El nombre es obligatorio";
    }

    if (!startDate) {
      newErrors.startDate = "La fecha de inicio es obligatoria";
    }

    if (!endDate) {
      newErrors.endDate = "La fecha de fin es obligatoria";
    } else if (startDate && new Date(endDate) <= new Date(startDate)) {
      newErrors.endDate =
        "La fecha de fin debe ser posterior a la fecha de inicio";
    }

    if (!image) {
      newErrors.image = "La imagen es obligatoria";
    }

    if (assignmentType === "category" && selectedCategories.length === 0) {
      newErrors.categories = "Selecciona al menos una categoría";
    }

    if (assignmentType === "manual" && selectedCollections.length === 0) {
      newErrors.collections = "Selecciona al menos una colección";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      // In a real app, you would submit the form data to the server
      console.log({
        name,
        type: bannerType,
        startDate,
        endDate,
        assignmentType,
        selectedCategories,
        selectedCollections,
        image,
        position,
        priority,
      });

      // navigate("/banners");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header section */}
      <div className="bg-amber-600 py-8 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-1">
            <Link
              to="/collections/banners"
              className="text-amber-100 hover:text-white mr-3"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-white">
              {isEditing ? "Editar Banner" : "Nuevo Banner"}
            </h1>
          </div>
          <p className="text-amber-100 max-w-xl">
            {isEditing
              ? "Modifica la configuración y asignación del banner existente."
              : "Crea un nuevo banner y asígnalo a categorías o colecciones específicas."}
          </p>
        </div>
      </div>

      {/* Main content area */}
      <div className="flex-1 py-6 px-6">
        <div className="max-w-6xl mx-auto">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left column - Banner information */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-lg border p-6">
                  <h2 className="text-lg font-medium text-gray-800 mb-4">
                    Información del Banner
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nombre del banner{" "}
                        <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ej: Promoción Verano 2025"
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                          errors.name ? "border-red-300" : "border-gray-300"
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Tipo de banner
                      </label>
                      <div className="flex space-x-4">
                        <div
                          onClick={() => setBannerType("generic")}
                          className={`flex-1 border rounded-lg p-4 cursor-pointer transition ${
                            bannerType === "generic"
                              ? "border-amber-500 bg-amber-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                bannerType === "generic"
                                  ? "border-amber-500"
                                  : "border-gray-400"
                              }`}
                            >
                              {bannerType === "generic" && (
                                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                              )}
                            </div>
                            <div>
                              <div className="font-medium text-gray-800">
                                Genérico
                              </div>
                              <div className="text-sm text-gray-500">
                                Banner estándar para colecciones
                              </div>
                            </div>
                          </div>
                        </div>

                        <div
                          onClick={() => {
                            setBannerType("sponsored");
                            setShowPromotionOptions(true);
                          }}
                          className={`flex-1 border rounded-lg p-4 cursor-pointer transition ${
                            bannerType === "sponsored"
                              ? "border-amber-500 bg-amber-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                bannerType === "sponsored"
                                  ? "border-amber-500"
                                  : "border-gray-400"
                              }`}
                            >
                              {bannerType === "sponsored" && (
                                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                              )}
                            </div>
                            <div>
                              <div className="font-medium text-gray-800">
                                Patrocinado
                              </div>
                              <div className="text-sm text-gray-500">
                                Mayor visibilidad y estadísticas
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {bannerType === "sponsored" && showPromotionOptions && (
                      <div className="border border-amber-200 bg-amber-50 rounded-lg p-4">
                        <div className="flex items-center mb-3">
                          <Star className="w-4 h-4 text-amber-500 mr-2" />
                          <h3 className="font-medium text-gray-800">
                            Opciones de promoción
                          </h3>
                        </div>

                        <div className="space-y-3">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Posición en página
                            </label>
                            <div className="flex space-x-4">
                              <label className="flex items-center">
                                <input
                                  type="radio"
                                  checked={position === "top"}
                                  onChange={() => setPosition("top")}
                                  className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                                />
                                <span className="ml-2 text-sm text-gray-700">
                                  Parte superior
                                </span>
                              </label>
                              <label className="flex items-center">
                                <input
                                  type="radio"
                                  checked={position === "bottom"}
                                  onChange={() => setPosition("bottom")}
                                  className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300"
                                />
                                <span className="ml-2 text-sm text-gray-700">
                                  Parte inferior
                                </span>
                              </label>
                            </div>
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Prioridad de visualización (1-10)
                            </label>
                            <input
                              type="number"
                              min="1"
                              max="10"
                              value={priority}
                              onChange={(e) =>
                                setPriority(parseInt(e.target.value))
                              }
                              className="w-24 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500"
                            />
                            <p className="mt-1 text-xs text-gray-500">
                              Mayor prioridad (10) se mostrará antes que menor
                              prioridad (1)
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Fecha de inicio{" "}
                          <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                              errors.startDate
                                ? "border-red-300"
                                : "border-gray-300"
                            }`}
                          />
                          <Calendar className="absolute right-3 top-2.5 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                        {errors.startDate && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.startDate}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Fecha de fin <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500 ${
                              errors.endDate
                                ? "border-red-300"
                                : "border-gray-300"
                            }`}
                          />
                          <Calendar className="absolute right-3 top-2.5 w-5 h-5 text-gray-400 pointer-events-none" />
                        </div>
                        {errors.endDate && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.endDate}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border p-6">
                  <h2 className="text-lg font-medium text-gray-800 mb-4">
                    Asignación de Colecciones
                  </h2>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Método de asignación
                      </label>
                      <div className="flex space-x-4">
                        <div
                          onClick={() => setAssignmentType("category")}
                          className={`flex-1 border rounded-lg p-4 cursor-pointer transition ${
                            assignmentType === "category"
                              ? "border-amber-500 bg-amber-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                assignmentType === "category"
                                  ? "border-amber-500"
                                  : "border-gray-400"
                              }`}
                            >
                              {assignmentType === "category" && (
                                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                              )}
                            </div>
                            <div>
                              <div className="font-medium text-gray-800">
                                Por categoría
                              </div>
                              <div className="text-sm text-gray-500">
                                Mostrar en todas las colecciones de las
                                categorías seleccionadas
                              </div>
                            </div>
                          </div>
                        </div>

                        <div
                          onClick={() => setAssignmentType("manual")}
                          className={`flex-1 border rounded-lg p-4 cursor-pointer transition ${
                            assignmentType === "manual"
                              ? "border-amber-500 bg-amber-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-5 h-5 rounded-full border flex items-center justify-center mr-3 ${
                                assignmentType === "manual"
                                  ? "border-amber-500"
                                  : "border-gray-400"
                              }`}
                            >
                              {assignmentType === "manual" && (
                                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                              )}
                            </div>
                            <div>
                              <div className="font-medium text-gray-800">
                                Selección manual
                              </div>
                              <div className="text-sm text-gray-500">
                                Elige colecciones específicas para mostrar el
                                banner
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {assignmentType === "category" && (
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700">
                          Selecciona categorías{" "}
                          <span className="text-red-500">*</span>
                        </label>

                        <div className="max-h-72 overflow-y-auto border rounded-lg divide-y">
                          {categories.map((category) => (
                            <div key={category.id} className="p-4">
                              <div className="flex items-center">
                                <input
                                  type="checkbox"
                                  id={`category-${category.id}`}
                                  checked={selectedCategories.includes(
                                    category.id
                                  )}
                                  onChange={() => toggleCategory(category.id)}
                                  className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                                />
                                <label
                                  htmlFor={`category-${category.id}`}
                                  className="ml-2 text-sm font-medium text-gray-700"
                                >
                                  {category.name}
                                </label>
                                <span className="ml-2 text-xs text-gray-500">
                                  ({category.subcategories.length}{" "}
                                  subcategorías)
                                </span>
                              </div>

                              {selectedCategories.includes(category.id) && (
                                <div className="ml-6 mt-2 grid grid-cols-1 sm:grid-cols-2 gap-2">
                                  {category.subcategories.map((subcategory) => (
                                    <div
                                      key={subcategory.id}
                                      className="flex items-center"
                                    >
                                      <div className="w-2 h-2 bg-gray-300 rounded-full mr-2"></div>
                                      <span className="text-sm text-gray-600">
                                        {subcategory.name}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {errors.categories && (
                          <p className="text-sm text-red-600">
                            {errors.categories}
                          </p>
                        )}
                      </div>
                    )}

                    {assignmentType === "manual" && (
                      <div className="space-y-3">
                        <label className="block text-sm font-medium text-gray-700">
                          Selecciona colecciones{" "}
                          <span className="text-red-500">*</span>
                        </label>

                        <div className="relative mb-3">
                          <input
                            type="text"
                            placeholder="Buscar colecciones..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-amber-500"
                          />
                          <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
                          {searchTerm && (
                            <button
                              onClick={() => setSearchTerm("")}
                              className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          )}
                        </div>

                        <div className="max-h-72 overflow-y-auto border rounded-lg divide-y">
                          {filteredCollections.length > 0 ? (
                            filteredCollections.map((collection) => (
                              <div
                                key={collection.id}
                                className="p-4 flex items-center justify-between hover:bg-gray-50"
                              >
                                <div className="flex items-center">
                                  <input
                                    type="checkbox"
                                    id={`collection-${collection.id}`}
                                    checked={selectedCollections.includes(
                                      collection.id
                                    )}
                                    onChange={() =>
                                      toggleCollection(collection.id)
                                    }
                                    className="w-4 h-4 text-amber-600 focus:ring-amber-500 border-gray-300 rounded"
                                  />
                                  <label
                                    htmlFor={`collection-${collection.id}`}
                                    className="ml-2 block"
                                  >
                                    <div className="text-sm font-medium text-gray-700">
                                      {collection.name}
                                    </div>
                                    <div className="text-xs text-gray-500 flex items-center">
                                      <span>{collection.category}</span>
                                      <ChevronRight className="w-3 h-3 mx-1" />
                                      <span>{collection.subcategory}</span>
                                    </div>
                                  </label>
                                </div>

                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    collection.status === "publicado"
                                      ? "bg-green-100 text-green-800"
                                      : "bg-yellow-100 text-yellow-800"
                                  }`}
                                >
                                  {collection.status === "publicado"
                                    ? "Publicado"
                                    : "Pendiente"}
                                </span>
                              </div>
                            ))
                          ) : (
                            <div className="p-6 text-center text-gray-500">
                              <LayoutGrid className="w-8 h-8 mx-auto text-gray-300 mb-2" />
                              <p>No se encontraron colecciones</p>
                            </div>
                          )}
                        </div>

                        {errors.collections && (
                          <p className="text-sm text-red-600">
                            {errors.collections}
                          </p>
                        )}

                        <div className="flex justify-between items-center text-sm text-gray-500">
                          <span>
                            {selectedCollections.length} colecciones
                            seleccionadas
                          </span>
                          {selectedCollections.length > 0 && (
                            <button
                              type="button"
                              onClick={() => setSelectedCollections([])}
                              className="text-amber-600 hover:text-amber-700"
                            >
                              Limpiar selección
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right column - Banner preview */}
              <div className="space-y-6">
                <div className="bg-white rounded-lg border p-6">
                  <h2 className="text-lg font-medium text-gray-800 mb-4">
                    Vista previa
                  </h2>

                  <div className="space-y-4">
                    <div className="border-2 border-dashed rounded-lg p-4 flex flex-col items-center justify-center bg-gray-50">
                      {image ? (
                        <div className="relative w-full">
                          <img
                            src={image}
                            alt="Vista previa del banner"
                            className="w-full h-40 object-cover rounded-md"
                          />
                          <button
                            type="button"
                            onClick={() => setImage(null)}
                            className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-sm hover:bg-gray-100 transition"
                          >
                            <X className="w-4 h-4 text-gray-600" />
                          </button>
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <ImageIcon className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                          <p className="text-sm text-gray-500 mb-2">
                            Arrastra una imagen o haz clic para cargar
                          </p>
                          <p className="text-xs text-gray-400">
                            PNG, JPG o WEBP (max. 2MB)
                          </p>
                        </div>
                      )}

                      <input
                        type="file"
                        id="banner-image"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      <label
                        htmlFor="banner-image"
                        className={`mt-4 px-4 py-2 text-sm font-medium rounded-md ${
                          image
                            ? "bg-gray-200 text-gray-700 hover:bg-gray-300"
                            : "bg-amber-600 text-white hover:bg-amber-700"
                        } cursor-pointer`}
                      >
                        {image ? "Cambiar imagen" : "Seleccionar imagen"}
                      </label>

                      {errors.image && (
                        <p className="mt-2 text-sm text-red-600">
                          {errors.image}
                        </p>
                      )}
                    </div>

                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                      <h3 className="text-sm font-medium text-gray-700 flex items-center">
                        <Info className="w-4 h-4 mr-1 text-amber-500" />
                        Información de asignación
                      </h3>

                      <div className="text-sm">
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-500">Tipo:</span>
                          <span className="font-medium text-gray-800">
                            {bannerType === "generic"
                              ? "Genérico"
                              : "Patrocinado"}
                          </span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-500">Período:</span>
                          <span className="font-medium text-gray-800">
                            {startDate && endDate
                              ? `${startDate} - ${endDate}`
                              : "No establecido"}
                          </span>
                        </div>
                        <div className="flex justify-between mb-1">
                          <span className="text-gray-500">Asignación:</span>
                          <span className="font-medium text-gray-800">
                            {assignmentType === "category"
                              ? "Por categoría"
                              : "Manual"}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-500">Colecciones:</span>
                          <span className="font-medium text-gray-800">
                            {assignmentType === "category"
                              ? selectedCategories.length > 0
                                ? `${selectedCategories.length} categorías`
                                : "0 categorías"
                              : selectedCollections.length > 0
                                ? `${selectedCollections.length} colecciones`
                                : "0 colecciones"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg border p-6">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-lg font-medium text-gray-800">
                      Acciones
                    </h2>
                    {isEditing && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <Clock className="w-3 h-3 mr-1" />
                        Programado
                      </span>
                    )}
                  </div>

                  <div className="space-y-3">
                    <button
                      type="submit"
                      className="w-full py-2 bg-amber-600 text-white rounded-md font-medium hover:bg-amber-700 flex items-center justify-center"
                    >
                      <Save className="w-4 h-4 mr-2" />
                      {isEditing ? "Guardar cambios" : "Crear banner"}
                    </button>

                    <button
                      type="button"
                      // onClick={() => navigate("/banners")}
                      className="w-full py-2 border border-gray-300 text-gray-700 rounded-md font-medium hover:bg-gray-50"
                    >
                      Cancelar
                    </button>

                    {isEditing && (
                      <button
                        type="button"
                        className="w-full py-2 bg-red-50 text-red-600 rounded-md font-medium hover:bg-red-100 mt-2"
                      >
                        Eliminar banner
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
