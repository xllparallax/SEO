/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "../../../../../../../../../components/ui/button";
import { useState } from "react";
import { Skeleton } from "../../../../../../../../../components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { useGetProducts } from "../../../-hooks/use-get-prodcucts";
import { DEFAULT_PRODUCTS_DATA } from "../../../-context/steps-contants";
import { Frown, Check, Search, Loader2, ChevronLeft } from "lucide-react";
// import { FloatingLabelInput } from "../../../../../../../../../components/ui/floating-label-input";

const FILTER_OPTIONS = {
  category: ["Electrónicos", "Ropa", "Hogar", "Deportes", "Libros"],
  brand: ["1", "2000545", "2000544", "7980", "7343", "2000740"],
  collection: ["Verano 2024", "Black Friday", "Nuevos", "Descuentos"],
  seller: ["Vendedor A", "Vendedor B", "Vendedor C"],
};

export function DynamicFilter({
  formData,
  updateFormData,
}: {
  formData: typeof DEFAULT_PRODUCTS_DATA;
  updateFormData: (data: Partial<typeof DEFAULT_PRODUCTS_DATA>) => void;
}) {
  console.log(formData);

  const { t } = useTranslation();

  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [searchTerms, setSearchTerms] = useState<Record<string, string>>({});

  const { fetchWithDynamicsFilters } = useGetProducts();

  const filters = formData?.filterDynamic || {};

  const updateFilter = (filterType: string, value: any) => {
    const updatedFilters = {
      ...filters,
      [filterType]: value,
    };

    updateFormData({
      filterDynamic: updatedFilters,
    });
  };

  const addToFilter = (filterType: string, item: string) => {
    const currentItems =
      (filters[filterType as keyof typeof filters] as string[]) || [];
    if (!currentItems.includes(item)) {
      updateFilter(filterType, [...currentItems, item]);
    }
  };

  const removeFromFilter = (filterType: string, item: string) => {
    const currentItems =
      (filters[filterType as keyof typeof filters] as string[]) || [];
    updateFilter(
      filterType,
      currentItems.filter((i) => i !== item)
    );
  };

  const clearFilter = (filterType: string) => {
    if (filterType === "price_range") {
      updateFilter(filterType, { min: 0, max: 0 });
    } else {
      updateFilter(filterType, []);
    }
  };

  const handleFetchProducts = async () => {
    const hasActiveFilters =
      (filters.brand && filters.brand.length > 0) ||
      (filters.seller && filters.seller.length > 0) ||
      (filters.collection && filters.collection.length > 0) ||
      (filters.category && filters.category.length > 0);

    if (!hasActiveFilters) {
      alert("Selecciona al menos un filtro para buscar productos");
      return;
    }

    updateFormData({ isLoading: true });
    setHasSearched(true);

    try {
      const response = await fetchWithDynamicsFilters.mutateAsync({
        category: filters.category || [],
        brand: filters.brand || ([] as string[]),
        collection: filters.collection || [],
        seller: filters.seller || [],
      });

      updateFormData({
        fetchedProducts: response.data || [],
        isLoading: false,
      });
    } catch (error) {
      console.error("Error al obtener productos:", error);
      updateFormData({
        fetchedProducts: [],
        isLoading: false,
      });
      alert("Error al obtener productos. Inténtalo de nuevo.");
    }
  };

  const getActiveFiltersCount = () => {
    let count = 0;

    if (filters.brand && filters.brand.length > 0) count++;
    if (filters.seller && filters.seller.length > 0) count++;
    if (filters.collection && filters.collection.length > 0) count++;
    if (filters.category && filters.category.length > 0) count++;
    // if (
    //   filters.price_range &&
    //   (filters.price_range.min > 0 || filters.price_range.max > 0)
    // )
    //   count++;

    return count;
  };

  const getFilteredOptions = (filterType: string) => {
    const options =
      FILTER_OPTIONS[filterType as keyof typeof FILTER_OPTIONS] || [];
    const searchTerm = searchTerms[filterType] || "";

    if (!searchTerm) return options;

    return options.filter((option) =>
      option.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const renderFilterDropdown = (filterType: string, label: string) => {
    const isActive = activeFilter === filterType;
    const selectedItems =
      (filters[filterType as keyof typeof filters] as string[]) || [];

    return (
      <div className="relative">
        <Button
          onClick={() => setActiveFilter(isActive ? null : filterType)}
          className={`relative flex items-center justify-center text-xs border rounded-lg ${
            selectedItems.length > 0
              ? "text-blue-600 bg-blue-50 hover:bg-blue-100 border-blue-200 dark:bg-blue-900/20 dark:hover:bg-blue-900/30 dark:border-blue-800 dark:text-blue-400"
              : "text-gray-600 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
          }`}
        >
          {label}
          {selectedItems.length > 0 && (
            <span className="ml-2.5 bg-white text-blue-600 rounded-full px-2 py-1 text-xs">
              {selectedItems.length}
            </span>
          )}
        </Button>

        {isActive && (
          <div className="absolute top-full left-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
            <div className="p-3">
              <div className="relative mb-3">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder={`Buscar ${label.toLowerCase()}...`}
                  value={searchTerms[filterType] || ""}
                  onChange={(e) =>
                    setSearchTerms((prev) => ({
                      ...prev,
                      [filterType]: e.target.value,
                    }))
                  }
                  className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="max-h-40 overflow-y-auto">
                {getFilteredOptions(filterType).map((option: any) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedItems.includes(option)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          addToFilter(filterType, option);
                        } else {
                          removeFromFilter(filterType, option);
                        }
                      }}
                      className="rounded border-gray-300"
                    />
                    <span className="text-sm">{option}</span>
                  </label>
                ))}
              </div>

              <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => clearFilter(filterType)}
                  className="flex-1"
                >
                  Limpiar
                </Button>
                <Button
                  size="sm"
                  onClick={() => setActiveFilter(null)}
                  className="flex-1"
                >
                  <Check size={14} className="mr-1" />
                  Aplicar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full min-h-96 h-auto flex flex-col items-start justify-start gap-7 p-4 border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 rounded-2xl">
      <div className="flex w-full items-center justify-start gap-3">
        <Button
          onClick={() => updateFormData({ productFilters: "none" })}
          icon={
            <ChevronLeft
              size={15}
              className="text-gray-600 dark:text-white hover:text-white dark:hover:text-gray-300"
            />
          }
          className="p-1.5 rounded-full bg-gray-100 dark:bg-gray-600"
        />
        <h2 className="text-sm font-bold text-gray-700 dark:text-gray-200">
          {t("seo:generate.collections.steps.products.buttons.dynamic.title")}
        </h2>
      </div>

      <div className="flex items-center justify-start w-full">
        <div className="flex w-full items-center justify-start gap-4">
          {/* <FloatingLabelInput
            label="Buscar productos"
            type="text"
            placeholder="Buscar productos"
            value={searchTerms.product || ""}
            className="bg-gray-100 dark:bg-gray-700 rounded-lg"
            // onChange={(e) => setSearchTerms((prev) => ({ ...prev, product: e.target.value }))}
          /> */}
          <div className="flex w-full items-center justify-start gap-4">
            {renderFilterDropdown("brand", "Brands")}
            {renderFilterDropdown("seller", "Sellers")}
            {renderFilterDropdown("collection", "Collections")}
          </div>

          <Button
            onClick={handleFetchProducts}
            disabled={getActiveFiltersCount() === 0 || formData.isLoading}
            icon={
              formData.isLoading ? (
                <Loader2 size={14} className="animate-spin" />
              ) : (
                <Search size={14} />
              )
            }
            className="p-2 rounded-full"
          />
        </div>
      </div>
      {formData.isLoading ? (
        <div className="w-full bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600 animate-pulse"
              >
                <div className="h-22 w-full bg-gray-300 dark:bg-gray-600"></div>

                <div className="p-3 space-y-2">
                  <div className="space-y-1">
                    <Skeleton h="13px" w="100%" />
                    <Skeleton h="13px" w="75%" />
                  </div>

                  <Skeleton h="13px" w="50%" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : formData.fetchedProducts &&
        Array.isArray(formData.fetchedProducts) &&
        formData.fetchedProducts.length > 0 ? (
        <div className="w-full bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 h-auto overflow-y-auto">
            {formData.fetchedProducts.map((product: any, index: number) => (
              <div
                key={product.productId || index}
                className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden border border-gray-200 dark:border-gray-600"
                onClick={() => {
                  const currentSelected = formData.selectedProducts || [];
                  const isSelected = currentSelected.includes(
                    product.productId
                  );

                  if (isSelected) {
                    updateFormData({
                      selectedProducts: currentSelected.filter(
                        (id) => id !== product.productId
                      ),
                    });
                  } else {
                    updateFormData({
                      selectedProducts: [...currentSelected, product.productId],
                    });
                  }
                }}
              >
                <div className="relative h-22 w-full bg-gray-200 dark:bg-gray-700">
                  <img
                    src={product.imageURL}
                    alt={product.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    draggable={false}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://via.placeholder.com/80x80?text=IMG";
                    }}
                  />
                </div>

                <div className="flex flex-col items-start justify-between h-22 w-full p-3">
                  <h4 className="text-xs font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {product.name}
                  </h4>
                  <div className="w-full flex items-center justify-between mt-2">
                    <p className="text-xs font-semibold text-green-600 dark:text-green-400">
                      ${product.price?.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500">
                      Stock: {product.stock > 999 ? "999+" : product.stock}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        !formData.isLoading &&
        hasSearched &&
        getActiveFiltersCount() > 0 && (
          <div className="flex-1 flex flex-col items-center justify-center w-full h-full bg-gray-50 dark:bg-gray-700 rounded-lg p-8 text-center">
            <Frown size={35} className="mx-auto text-gray-400 mb-4" />
            <div className="flex flex-col items-center justify-center gap-1">
              <h3 className="text-sm font-bold text-gray-800 dark:text-gray-300">
                {t(
                  "seo:generate.collections.steps.products.filters.dynamic.messages.noProducts"
                )}
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                {t(
                  "seo:generate.collections.steps.products.filters.dynamic.messages.noProductsDescription"
                )}
              </p>
            </div>
          </div>
        )
      )}
    </div>
  );
}
