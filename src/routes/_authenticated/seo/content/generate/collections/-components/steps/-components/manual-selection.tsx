/* eslint-disable @typescript-eslint/no-explicit-any */
import { Button } from "../../../../../../../../../components/ui/button";
import { Skeleton } from "../../../../../../../../../components/ui/skeleton";
import { useTranslation } from "react-i18next";
import { useGetProducts } from "../../../-hooks/use-get-prodcucts";
import type { DEFAULT_PRODUCTS_DATA } from "../../../-context/steps-contants";
import { useRef, useState, useEffect } from "react";
import {
  Plus,
  Check,
  Frown,
  Loader2,
  ChevronLeft,
  ChevronDown,
} from "lucide-react";

const DEBOUNCE_DELAY = 700;

type SearchType = "name" | "productId" | "sku" | "productClusterIds";

const SEARCH_TYPE_OPTIONS: {
  value: SearchType;
  label: string;
  placeholder: string;
}[] = [
  {
    value: "name",
    label: "Nombre",
    placeholder: "Buscar por nombre del producto...",
  },
  {
    value: "productId",
    label: "ID Producto",
    placeholder: "Buscar por ID del producto...",
  },
  { value: "sku", label: "SKU", placeholder: "Buscar por SKU..." },
  {
    value: "productClusterIds",
    label: "Cluster IDs",
    placeholder: "Buscar por cluster IDs...",
  },
];

export function ManualSelection({
  formData,
  updateFormData,
}: {
  formData: typeof DEFAULT_PRODUCTS_DATA;
  updateFormData: (data: Partial<typeof DEFAULT_PRODUCTS_DATA>) => void;
}) {
  const { t } = useTranslation();

  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  const debounceTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { fetchManualProductsFilters } = useGetProducts();

  const filters = formData?.filters || { type: "name", value: "" };
  const currentSearchType = filters.type || "name";
  const searchValue = filters.value || "";

  const currentTypeConfig =
    SEARCH_TYPE_OPTIONS.find((option) => option.value === currentSearchType) ||
    SEARCH_TYPE_OPTIONS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (debounceTimeoutRef.current) {
        clearTimeout(debounceTimeoutRef.current);
      }
    };
  }, []);

  const updateSearchType = (newType: SearchType) => {
    updateFormData({
      filters: {
        ...filters,
        type: newType,
      },
    });
    setIsDropdownOpen(false);

    if (searchValue.trim()) {
      debouncedSearch(searchValue, newType);
    }
  };

  const updateSearchValue = (newValue: string) => {
    updateFormData({
      filters: {
        ...filters,
        value: newValue,
      },
    });
  };

  const triggerSearch = async (
    searchTerm: string,
    searchType: SearchType = currentSearchType
  ) => {
    if (!searchTerm.trim()) {
      updateFormData({
        fetchedProducts: [],
        isLoading: false,
        totalCount: 0,
      });
      setHasSearched(false);
      return;
    }

    updateFormData({ isLoading: true });
    setHasSearched(true);

    try {
      const response = await fetchManualProductsFilters.mutateAsync({
        type: searchType,
        value: searchTerm.trim(),
      });

      updateFormData({
        fetchedProducts: response.data || [],
        totalCount: response.totalCount || 0,
        isLoading: false,
      });
    } catch (error) {
      console.error("Error al obtener productos:", error);
      updateFormData({
        fetchedProducts: [],
        totalCount: 0,
        isLoading: false,
      });
    }
  };

  const debouncedSearch = (
    searchTerm: string,
    searchType: SearchType = currentSearchType
  ) => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current);
    }

    debounceTimeoutRef.current = setTimeout(() => {
      triggerSearch(searchTerm, searchType);
    }, DEBOUNCE_DELAY);
  };

  const handleSearchChange = (value: string) => {
    updateSearchValue(value);
    debouncedSearch(value);
  };

  const totalCount = formData?.totalCount || 0;
  const displayedCount = formData?.fetchedProducts?.length || 0;
  const hasMoreProducts = totalCount > displayedCount;
  const remainingProducts = totalCount - displayedCount;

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
          {t("seo:generate.collections.steps.products.buttons.manual.title")}
        </h2>
      </div>

      <div className="flex items-center justify-start w-full">
        <div className="flex w-full items-center justify-center gap-4">
          <div className="relative flex-1">
            <div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="absolute left-3 top-[4px] transform z-10 cursor-pointer"
              >
                <div className="flex items-center gap-1 px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors">
                  <span className="text-xs font-medium w-14 whitespace-nowrap overflow-hidden text-ellipsis">
                    {currentTypeConfig.label}
                  </span>
                  <ChevronDown
                    size={12}
                    className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                  />
                </div>
              </div>

              {isDropdownOpen && (
                <div className="absolute top-full left-3 mt-10 w-48 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-20">
                  <div className="py-1">
                    {SEARCH_TYPE_OPTIONS.map((option) => (
                      <div
                        key={option.value}
                        onClick={() => updateSearchType(option.value)}
                        className={`flex items-center gap-2 px-3 py-2 text-xs cursor-pointer transition-colors ${
                          currentSearchType === option.value
                            ? "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300"
                            : "hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                        }`}
                      >
                        <div
                          className={`w-3 h-3 rounded border-2 flex items-center justify-center ${
                            currentSearchType === option.value
                              ? "bg-blue-600 border-blue-600"
                              : "border-gray-300 dark:border-gray-600"
                          }`}
                        >
                          {currentSearchType === option.value && (
                            <Check size={8} className="text-white" />
                          )}
                        </div>
                        <span className="font-medium">{option.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <input
              type="text"
              placeholder={currentTypeConfig.placeholder}
              value={searchValue}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-80 pl-28 pr-10 py-2 text-xs dark:text-white border dark:border-none dark:bg-gray-700 border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      {searchValue.trim() && (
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
              const isSelected =
                formData.selectedProducts?.includes(product.productId) || false;

              return (
                <div
                  key={product.productId || index}
                  className={`relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden border cursor-pointer transition-all hover:shadow-md ${
                    isSelected
                      ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-800"
                      : "border-gray-200 dark:border-gray-600"
                  }`}
                  onClick={() => {
                    const currentSelected = formData.selectedProducts || [];

                    if (isSelected) {
                      updateFormData({
                        selectedProducts: currentSelected.filter(
                          (id) => id !== product.productId
                        ),
                      });
                    } else {
                      updateFormData({
                        selectedProducts: [
                          ...currentSelected,
                          product.productId,
                        ],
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

                    <div className="absolute top-2 right-2">
                      <div
                        className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                          isSelected
                            ? "bg-blue-600 border-blue-600"
                            : "bg-white border-gray-300"
                        }`}
                      >
                        {isSelected && (
                          <Check size={12} className="text-white" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start justify-between h-22 w-full p-3">
                    <h4
                      className={`text-xs font-bold line-clamp-2 transition-colors ${
                        isSelected
                          ? "text-blue-700 dark:text-blue-300"
                          : "text-gray-900 dark:text-white"
                      }`}
                    >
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
        searchValue.trim() && (
          <div className="flex-1 flex flex-col items-center justify-center w-full h-full bg-gray-50 dark:bg-gray-700 rounded-lg p-8 text-center">
            <Frown size={35} className="mx-auto text-gray-400 mb-4" />
            <div className="flex flex-col items-center justify-center gap-1">
              <h3 className="text-sm font-bold text-gray-800 dark:text-gray-300">
                No se encontraron productos
              </h3>
              <p className="text-xs text-gray-600 dark:text-gray-400 text-center">
                Intenta con otros términos de búsqueda o cambia el tipo de
                búsqueda
              </p>
            </div>
          </div>
        )
      )}
    </div>
  );
}
