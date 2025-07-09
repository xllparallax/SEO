/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "../../../../../../../../../components/ui/button";
import { Skeleton } from "../../../../../../../../../components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { useGetProducts } from "../../../-hooks/use-get-prodcucts";
import { DEFAULT_PRODUCTS_DATA } from "../../../-context/steps-contants";
import { useState, useEffect, useRef } from "react";
import {
  X,
  Plus,
  Frown,
  Check,
  Eraser,
  Search,
  Loader2,
  ChevronLeft,
} from "lucide-react";

const FILTER_OPTIONS = {
  category: ["Electrónicos", "Ropa", "Hogar", "Deportes", "Libros"],
  brand: ["1", "2000545", "2000544", "7980", "7343", "2000740"],
  collection: ["Verano 2024", "Black Friday", "Nuevos", "Descuentos"],
  seller: ["Vendedor A", "Vendedor B", "Vendedor C"],
};

const DEBOUNCE_DELAY = 700;

export function DynamicFilter({
  formData,
  updateFormData,
}: {
  formData: typeof DEFAULT_PRODUCTS_DATA;
  updateFormData: (data: Partial<typeof DEFAULT_PRODUCTS_DATA>) => void;
}) {
  const { t } = useTranslation();

  const [hasSearched, setHasSearched] = useState<boolean>(false);
  const [searchTerms, setSearchTerms] = useState<Record<string, string>>({});

  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const triggerSearch = async (currentFilters: any) => {
    const hasActiveFilters =
      (currentFilters.brand && currentFilters.brand.length > 0) ||
      (currentFilters.seller && currentFilters.seller.length > 0) ||
      (currentFilters.collection && currentFilters.collection.length > 0) ||
      (currentFilters.category && currentFilters.category.length > 0) ||
      (currentFilters.name && currentFilters.name.trim().length > 0);

    if (!hasActiveFilters) {
      updateFormData({
        fetchedProducts: [],
        isLoading: false,
      });
      setHasSearched(false);
      return;
    }

    updateFormData({ isLoading: true });
    setHasSearched(true);

    try {
      const response = await fetchWithDynamicsFilters.mutateAsync({
        category: currentFilters.category || [],
        brand: currentFilters.brand || [],
        collection: currentFilters.collection || [],
        seller: currentFilters.seller || [],
        name: currentFilters.name || "",
      });

      updateFormData({
        fetchedProducts: response.data || [],
        totalCount: response.totalCount,
        isLoading: false,
      });
    } catch (error) {
      console.error("Error al obtener productos:", error);
      updateFormData({
        fetchedProducts: [],
        isLoading: false,
      });
    }
  };

  const debouncedSearch = (searchValue: string) => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(async () => {
      const updatedFilters = {
        ...filters,
        name: searchValue,
      };

      updateFilter("name", searchValue);

      await triggerSearch(updatedFilters);
    }, DEBOUNCE_DELAY);
  };

  const handleProductNameChange = (value: string) => {
    setSearchTerms((prev) => ({ ...prev, product: value }));
    debouncedSearch(value);
  };

  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const addToFilter = async (filterType: string, item: string) => {
    const currentItems =
      (filters[filterType as keyof typeof filters] as string[]) || [];
    if (!currentItems.includes(item)) {
      const newItems = [...currentItems, item];
      updateFilter(filterType, newItems);

      await triggerSearch({
        ...filters,
        [filterType]: newItems,
      });
    }
  };

  const removeFromFilter = async (filterType: string, item: string) => {
    const currentItems =
      (filters[filterType as keyof typeof filters] as string[]) || [];
    const newItems = currentItems.filter((i) => i !== item);
    updateFilter(filterType, newItems);

    await triggerSearch({
      ...filters,
      [filterType]: newItems,
    });
  };

  const clearFilter = async (filterType: string) => {
    if (filterType === "price_range") {
      updateFilter(filterType, { min: 0, max: 0 });
    } else {
      updateFilter(filterType, []);
    }

    await triggerSearch({
      ...filters,
      [filterType]: [],
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;

    if (filters.brand && filters.brand.length > 0) count++;
    if (filters.seller && filters.seller.length > 0) count++;
    if (filters.collection && filters.collection.length > 0) count++;
    if (filters.category && filters.category.length > 0) count++;
    if (filters.name && filters.name.trim().length > 0) count++;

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

  const getOverlayOpacity = (
    index: number,
    totalDisplayed: number,
    hasMore: boolean
  ) => {
    if (!hasMore) return 0;

    const fadeStartIndex = Math.max(0, totalDisplayed - 4);
    if (index < fadeStartIndex) return 0;

    const fadeProgress =
      (index - fadeStartIndex) / (totalDisplayed - fadeStartIndex - 1);
    return Math.min(fadeProgress * 0.7, 0.7);
  };

  const isLastProduct = (
    index: number,
    totalDisplayed: number,
    hasMore: boolean
  ) => {
    return hasMore && index === totalDisplayed - 1;
  };

  const renderFilterDropdown = (filterType: string, label: string) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const selectedItems =
      (filters[filterType as keyof typeof filters] as string[]) || [];

    return (
      <div className="relative">
        <Button
          onClick={() => setIsOpen(!isOpen)}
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

        {isOpen && (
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
                  className="w-full pl-10 pr-4 py-2 text-xs dark:text-white border dark:border-none dark:bg-gray-700 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div
                className="max-h-40 overflow-y-auto"
                style={{ scrollbarWidth: "none" }}
              >
                {getFilteredOptions(filterType).map((option: any) => {
                  const isSelected = selectedItems.includes(option);

                  return (
                    <div
                      key={option}
                      onClick={() => {
                        if (isSelected) {
                          removeFromFilter(filterType, option);
                        } else {
                          addToFilter(filterType, option);
                        }
                      }}
                      className={`flex items-center justify-start gap-4 p-2 rounded cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800"
                          : "hover:bg-gray-50 dark:hover:bg-gray-700"
                      }`}
                    >
                      <div
                        className={`w-3 h-3 rounded border-2 flex items-center justify-center ${
                          isSelected
                            ? "bg-blue-600 border-blue-600"
                            : "border-gray-300 dark:border-gray-600"
                        }`}
                      >
                        {isSelected && (
                          <Check size={10} className="text-white" />
                        )}
                      </div>
                      <span
                        className={`text-xs ${
                          isSelected
                            ? "text-blue-700 dark:text-blue-300 font-medium"
                            : "text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        {option}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-2 mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                <Button
                  disabled={
                    !(
                      (Array.isArray(selectedItems) &&
                        selectedItems.length > 0) ||
                      (typeof searchTerms[filterType] === "string" &&
                        searchTerms[filterType].trim().length > 0)
                    )
                  }
                  icon={<Eraser size={14} />}
                  onClick={() => clearFilter(filterType)}
                  className="flex-1 text-xs text-gray-600 dark:text-gray-200 bg-indigo-100 dark:bg-indigo-700 border-indigo-200 dark:border-indigo-700 hover:bg-indigo-200 dark:hover:bg-indigo-600"
                >
                  Limpiar
                </Button>
                <Button
                  icon={<X size={14} />}
                  onClick={() => setIsOpen(false)}
                  className="flex-1 text-xs text-gray-600 dark:text-gray-200 bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600"
                >
                  Cerrar
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const totalCount = formData?.totalCount || 0;
  const displayedCount = formData?.fetchedProducts?.length || 0;
  const hasMoreProducts = totalCount > displayedCount;
  const remainingProducts = totalCount - displayedCount;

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
        <div className="flex w-full items-center justify-center gap-4">
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Buscar productos"
              value={searchTerms.product || ""}
              onChange={(e) => handleProductNameChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-xs dark:text-white border dark:border-none dark:bg-gray-700 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex w-full items-center justify-start gap-4">
            {renderFilterDropdown("brand", "Brands")}
            {renderFilterDropdown("seller", "Sellers")}
            {renderFilterDropdown("collection", "Collections")}
          </div>
        </div>
      </div>

      {getActiveFiltersCount() > 0 && (
        <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400">
          {formData.isLoading && <Loader2 size={12} className="animate-spin" />}
          <span>
            {formData.isLoading
              ? "Buscando productos..."
              : `${totalCount} productos encontrados`}
          </span>
          {hasMoreProducts && !formData.isLoading && (
            <span className="text-gray-500 dark:text-gray-400">
              • Mostrando primeros {displayedCount}
            </span>
          )}
        </div>
      )}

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
            {formData.fetchedProducts.map((product: any, index: number) => {
              const overlayOpacity = getOverlayOpacity(
                index,
                displayedCount,
                hasMoreProducts
              );
              const isLast = isLastProduct(
                index,
                displayedCount,
                hasMoreProducts
              );

              return (
                <div
                  key={product.productId || index}
                  className="relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden border-gray-200 dark:border-gray-600 border cursor-pointer transition-all hover:shadow-md"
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
                    <h4 className="text-xs font-bold line-clamp-2 transition-colors text-gray-900 dark:text-white">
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

                  {overlayOpacity > 0 && (
                    <div
                      className="absolute inset-0 bg-gray-900 dark:bg-black rounded-lg pointer-events-none"
                      style={{ opacity: overlayOpacity }}
                    />
                  )}

                  {isLast && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="bg-white dark:bg-gray-800 rounded-lg px-3 py-2 shadow-lg border border-gray-200 dark:border-gray-700">
                        <div className="flex items-center gap-2">
                          <Plus
                            size={14}
                            className="text-blue-600 dark:text-blue-400"
                          />
                          <span className="text-xs font-bold text-gray-900 dark:text-white">
                            {remainingProducts.toLocaleString()} más
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 dark:text-gray-400 text-center mt-1">
                          productos
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {formData.selectedProducts &&
            formData.selectedProducts.length > 0 && (
              <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-800">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-blue-700 dark:text-blue-300">
                    ✓ {formData.selectedProducts.length} productos seleccionados
                  </p>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateFormData({ selectedProducts: [] })}
                    className="text-xs"
                  >
                    Limpiar selección
                  </Button>
                </div>
              </div>
            )}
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
