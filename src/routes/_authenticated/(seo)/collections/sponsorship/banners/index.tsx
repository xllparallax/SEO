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
  Star,
  Info,
  Layers,
  Check,
  Tag,
} from "lucide-react";

export const Route = createFileRoute(
  "/_authenticated/(seo)/collections/sponsorship/banners/"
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
    from: "/_authenticated/(seo)/collections/sponsorship/banners/",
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
  // const [searchTerm, setSearchTerm] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPromotionOptions] = useState(false);
  const [position, setPosition] = useState<"top" | "bottom">("top");
  const [priority, setPriority] = useState<number>(1);
  const [selectedTargetType, setSelectedTargetType] = useState("collection");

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
  // const toggleCategory = (categoryId: number) => {
  //   setSelectedCategories((prev) => {
  //     if (prev.includes(categoryId)) {
  //       return prev.filter((id) => id !== categoryId);
  //     } else {
  //       return [...prev, categoryId];
  //     }
  //   });
  // };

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
    <div className="bg-gray-50 flex flex-col flex-1 gap-4 py-6 px-6">
      {/* Header section */}
      <div className="bg-amber-600 py-8 px-6  rounded-xl">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center mb-1">
            <Link
              to="/collections/sponsorship"
              className="text-amber-100 hover:text-white mr-3"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="text-3xl font-bold text-white">Patrocinar Banner</h1>
          </div>
          <p className="text-amber-100 max-w-xl">
            {isEditing
              ? "Modifica la configuración y asignación del banner existente."
              : "Crea un nuevo banner y asígnalo a categorías o colecciones específicas."}
          </p>
        </div>
      </div>

      <div className="flex-1">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left column - Banner information */}
            <div className="flex flex-col lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h2 className="text-lg font-medium text-gray-800 mb-4">
                  Información del Banner
                </h2>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre de la campaña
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
                      <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                    )}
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
                        Fecha de inicio <span className="text-red-500">*</span>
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
              <div className="flex flex-col flex-1 h-full gap-4 bg-white rounded-lg border border-gray-200 p-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Tipo de destino
                  </label>

                  <div className="flex space-x-4">
                    <div
                      className={`flex-1 border rounded-lg p-4 cursor-pointer hover:border-indigo-300 ${
                        selectedTargetType === "collection"
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-gray-200"
                      }`}
                      onClick={() => setSelectedTargetType("collection")}
                    >
                      <div className="flex items-center">
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center mr-2 ${
                            selectedTargetType === "collection"
                              ? "border-indigo-500 bg-indigo-100"
                              : "border-gray-300"
                          }`}
                        >
                          {selectedTargetType === "collection" && (
                            <Check size={12} className="text-indigo-600" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 flex items-center">
                            <Layers
                              size={16}
                              className="text-indigo-600 mr-1"
                            />
                            Colecciones específicas
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 mt-2 ml-7">
                        Selecciona colecciones individuales para mostrar el
                        banner
                      </p>
                    </div>

                    <div
                      className={`flex-1 border rounded-lg p-4 cursor-pointer hover:border-indigo-300 ${
                        selectedTargetType === "category"
                          ? "border-indigo-500 bg-indigo-50"
                          : "border-gray-200"
                      }`}
                      onClick={() => setSelectedTargetType("category")}
                    >
                      <div className="flex items-center">
                        <div
                          className={`w-5 h-5 rounded-full border flex items-center justify-center mr-2 ${
                            selectedTargetType === "category"
                              ? "border-indigo-500 bg-indigo-100"
                              : "border-gray-300"
                          }`}
                        >
                          {selectedTargetType === "category" && (
                            <Check size={12} className="text-indigo-600" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium text-gray-900 flex items-center">
                            <Tag size={16} className="text-purple-600 mr-1" />
                            Categorías completas
                          </h3>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 mt-2 ml-7">
                        Muestra el banner en todas las colecciones de
                        determinadas categorías
                      </p>
                    </div>
                  </div>
                </div>
                {/* Collection or Category Selection */}
                {selectedTargetType === "collection" ? (
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="block text-sm font-medium text-gray-700">
                        Seleccionar colecciones
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="Buscar colección..."
                          className="px-9 py-1 border border-gray-300 rounded-lg text-sm w-64"
                        />
                        <Search
                          size={14}
                          className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                        />
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg max-h-64 overflow-y-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50 sticky top-0">
                          <tr>
                            <th
                              scope="col"
                              className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10"
                            >
                              <input
                                type="checkbox"
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                              />
                            </th>
                            <th
                              scope="col"
                              className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            >
                              Colección
                            </th>
                            <th
                              scope="col"
                              className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            >
                              Categoría
                            </th>
                            <th
                              scope="col"
                              className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                            >
                              Visitas
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {collections.map((collection) => (
                            <tr
                              key={collection.id}
                              className={`hover:bg-gray-50 cursor-pointer ${
                                selectedCollections.includes(collection.id)
                                  ? "bg-indigo-50"
                                  : ""
                              }`}
                              // onClick={() =>
                              //   toggleCollectionSelection(collection.id)
                              // }
                            >
                              <td className="px-3 py-2 whitespace-nowrap">
                                <input
                                  type="checkbox"
                                  checked={selectedCollections.includes(
                                    collection.id
                                  )}
                                  onChange={() => {}}
                                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                />
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap">
                                <div className="text-sm font-medium text-gray-900">
                                  {collection.name}
                                </div>
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap">
                                <div className="text-sm text-gray-500">
                                  {collection.category}
                                </div>
                              </td>
                              <td className="px-3 py-2 whitespace-nowrap">
                                <div className="text-sm text-gray-700">
                                  {/* {collection.visits} */}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div className="flex justify-between mt-2">
                      <span className="text-sm text-gray-500">
                        {selectedCollections.length} colecciones seleccionadas
                      </span>
                      <button className="text-sm text-indigo-600">
                        Limpiar selección
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                      Seleccionar categorías
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                      {categories.map((category) => (
                        <div
                          key={category.id}
                          className={`border rounded-lg p-3 cursor-pointer hover:border-indigo-300 ${
                            selectedCategories.includes(category.id)
                              ? "border-indigo-500 bg-indigo-50"
                              : "border-gray-200"
                          }`}
                          // onClick={() => toggleCategorySelection(category.id)}
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-5 h-5 rounded flex items-center justify-center mr-2 ${
                                selectedCategories.includes(category.id)
                                  ? "bg-indigo-500"
                                  : "border border-gray-300"
                              }`}
                            >
                              {selectedCategories.includes(category.id) && (
                                <Check size={14} className="text-white" />
                              )}
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">
                                {category.name}
                              </h3>
                              <p className="text-xs text-gray-500">
                                {/* {category.} colecciones */}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fecha de inicio
                    </label>
                    <input
                      type="date"
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Fecha de fin
                    </label>
                    <input
                      type="date"
                      className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-lg border border-gray-200 p-6">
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

              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-lg font-medium text-gray-800">
                    Acciones
                  </h2>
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
  );
}
