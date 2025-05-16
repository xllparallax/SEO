/* eslint-disable @typescript-eslint/ban-ts-comment */
import {
  Product,
  AddProductsVtexProps,
} from "../../collections/generate/types";
import { Button } from "../ui/button";
import { Select } from "../ui/select";
import AlertDialog from "../ui/alert-dialog";
import { Skeleton } from "../ui/skeleton";
import { InputText } from "../ui/input";
import { useGetBrands } from "../../collections/generate/hooks/use-get-brands";
import { CategoryTree } from "../collections/category-tree";
import { useGetSellers } from "../../collections/generate/hooks/use-get-sellers";
import { useGetProducts } from "../../collections/generate/hooks/use-get-products";
import { InfiniteSelect } from "../ui/infinty-select";
import { useEffect, useState } from "react";
import {
  Filter,
  Search,
  ChevronLeft,
  CircleCheck,
  ChevronRight,
} from "lucide-react";

export interface QuerysProps {
  searchQuery: string;
  optionQuery: "" | "name" | "productId" | "sku" | "productClusterId";
  from: number;
  to: number;
  sellers: string;
  brands: string;
  priceMin: string;
  priceMax: string;
  category1: string;
  category2: string;
  category3: string;
}

export interface SelectedProps {
  optionQuery: string;
  sellers: string;
  brands: string;
  category1: string;
  category2: string;
  category3: string;
}

interface PaginationVtexProps {
  data: number;
  querys: QuerysProps;
  setQuerys: React.Dispatch<React.SetStateAction<QuerysProps>>;
}

const PaginationVtex: React.FC<PaginationVtexProps> = ({
  data,
  querys,
  setQuerys,
}) => {
  const handlePrev = () => {
    setQuerys((prev: QuerysProps) => {
      const newFrom = Math.max(prev.from - 12, 0);
      const newTo = newFrom + 11;
      return { ...prev, from: newFrom, to: newTo };
    });
  };

  const handleNext = () => {
    setQuerys((prev: QuerysProps) => {
      const newFrom = prev.from + 12;
      const newTo = Math.min(newFrom + 12);
      return { ...prev, from: newFrom, to: newTo };
    });
  };

  return (
    <div className="flex items-center justify-center gap-12">
      <Button
        onClick={handlePrev}
        disabled={querys.from === 0}
        className="p-2 rounded-full"
      >
        <ChevronLeft size={15} />
      </Button>
      <div>
        <span>
          {querys.from} - {querys.to}
        </span>
      </div>
      <Button
        onClick={handleNext}
        disabled={data < 12}
        className="p-2 rounded-full disabled:opacity-50"
      >
        <ChevronRight size={15} />
      </Button>
    </div>
  );
};

const ProductItem: React.FC<{
  product: Product;
  selected: boolean;
  onToggleSelect: (product: Product) => void;
}> = ({ product, selected, onToggleSelect }) => {
  return (
    <div
      className={`flex w-full gap-3 items-center rounded-lg overflow-hidden py-2.5 px-4 border bg-white ${
        selected ? "border-indigo-500" : "border-gray-200"
      }`}
    >
      <div className="flex-shrink-0">
        <button
          onClick={() => onToggleSelect(product)}
          className="w-5 h-5 rounded-full border flex items-center justify-center cursor-pointer border-gray-200 bg-gray-100"
        >
          {selected && <CircleCheck size={20} className="text-indigo-600" />}
        </button>
      </div>
      <div className="flex-shrink-0 h-auto w-auto mr-1 rounded-2xl overflow-hidden">
        <img
          src={product.imageURL || "/placeholder.svg"}
          alt={product.name}
          width={50}
          height={50}
          draggable="false"
          className="object-cover object-center rounded-2xl"
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-700 truncate line-clamp-1">
          {product.name}
        </p>
        <p className="text-xs text-gray-500">ID: {product.productId}</p>
        <div className="flex gap-5 items-center mt-1">
          <p className="text-xs font-bold text-gray-600">
            $ {product.price.toLocaleString()}
          </p>
          <p className="ml-2 text-xs text-gray-500">
            Stock: {product.stock.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export function AddProductsVtex({
  open,
  onClose,
  collection,
  handleToggleSelect,
}: AddProductsVtexProps) {
  const options = [
    { value: "name", label: "Nombre" },
    { value: "productId", label: "ID" },
    { value: "sku", label: "Sku" },
    { value: "productClusterId", label: "ClusterID" },
  ];
  const [showFilters, setShowFilters] = useState<boolean>(false);

  const [selected, setSelected] = useState<SelectedProps>({
    optionQuery: "",
    sellers: "",
    brands: "",
    category1: "",
    category2: "",
    category3: "",
  });

  const [querys, setQuerys] = useState<QuerysProps>({
    searchQuery: "",
    optionQuery: "name",
    from: 0,
    to: 11,
    sellers: "",
    brands: "",
    priceMin: "",
    priceMax: "",
    category1: "",
    category2: "",
    category3: "",
  });

  const { data, isLoading } = useGetProducts({
    open,
    searchQuery: querys.searchQuery,
    optionQuery: querys.optionQuery,
    from: querys.from,
    to: querys.to,
    sellers: querys.sellers,
    brands: querys.brands,
    priceMin: querys.priceMin,
    priceMax: querys.priceMax,
    category1: querys.category1,
    category2: querys.category2,
    category3: querys.category3,
  });

  const { data: sellers, isLoading: isLoadingSellers } = useGetSellers({
    open,
  });

  const [pageBrands, setPageBrands] = useState<number>(1);

  const { data: brands } = useGetBrands({
    open,
    page: pageBrands,
  });

  const [allBrands, setAllBrands] = useState([]);

  useEffect(() => {
    if (brands) {
      // @ts-ignore
      setAllBrands((prev) => [...prev, ...brands]);
    }
  }, [brands]);

  const handleOnChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setQuerys((prev) => ({ ...prev, [name]: value }));
  };

  const handleCloseModal = () => {
    setShowFilters(!showFilters);
  };

  return (
    <AlertDialog
      open={open}
      onClose={onClose}
      className="max-h-[90%] w-[700px]"
      title={"Agregar productos"}
      description={
        <div className="flex flex-col w-full gap-7 justify-center items-center">
          <div className="flex justify-between items-center w-full gap-4">
            <div className="relative">
              <InputText
                value={querys.searchQuery}
                name="searchQuery"
                onChange={handleOnChange}
                className="pl-36 border-none bg-gray-50 text-xs w-72"
                placeholder={`Buscar por ${selected.optionQuery === "name" ? "nombre" : selected.optionQuery === "sku" ? "sku" : selected.optionQuery === "productId" ? "productId" : "clusterId"}...`}
              />
              <Search
                size={17}
                className="text-gray-400 absolute left-3 top-1/2 -translate-y-1/2"
              />
              <Select
                options={options}
                value={selected.optionQuery}
                //@ts-ignore
                onChange={(val: QuerysProps["optionQuery"]) => {
                  setSelected((prev) => ({ ...prev, optionQuery: val }));
                  setQuerys((prev) => ({
                    ...prev,
                    from: 0,
                    to: 11,
                    optionQuery: val,
                  }));
                }}
                placeholder="Buscar por..."
                absolute="absolute left-10 top-1/2 -translate-y-1/2"
                className="text-xs bg-gray-100 w-24"
              />
            </div>
            <div className="flex items-center justify-end gap-4 w-full">
              {isLoadingSellers ? (
                <Skeleton h="2.5rem" w="6rem" className="rounded-2xl" />
              ) : (
                <Select
                  // @ts-ignore
                  options={sellers}
                  value={selected.sellers}
                  onChange={(val: QuerysProps["sellers"]) => {
                    setSelected((prev) => ({ ...prev, sellers: val }));
                    setQuerys((prev) => ({ ...prev, sellers: val }));
                  }}
                  placeholder="Seller"
                  className="w-24 bg-gray-100 text-xs"
                />
              )}
              <InfiniteSelect
                // @ts-ignore
                options={allBrands}
                value={selected.brands}
                onChange={(val: QuerysProps["brands"]) => {
                  setSelected((prev) => ({ ...prev, brands: val }));
                  setQuerys((prev) => ({ ...prev, brands: val }));
                }}
                placeholder="Brands"
                onLoadMore={() => setPageBrands((prev) => prev + 1)}
                className="w-24 bg-gray-100 text-xs rounded-md"
              />
              <Button
                onClick={handleCloseModal}
                className="relative px-3 py-1.5 bg-gray-100 hover:bg-gray-100"
              >
                <Filter size={16} className="text-gray-400" />
              </Button>
              {showFilters && (
                <div
                  className="absolute flex flex-col gap-4 z-50 top-26 right-6 w-64 bg-white border border-gray-200 rounded-md p-4 transition-all duration-300 animate-fade-in"
                  style={{ animation: "fadeIn 0.3s ease-in-out" }}
                >
                  <p className="text-xs font-semibold text-gray-700">
                    Filtros Avanzados
                  </p>
                  <CategoryTree
                    selected={selected}
                    setSelected={setSelected}
                    setQuery={setQuerys}
                  />
                  <div className="flex flex-col gap-3">
                    <InputText
                      name="priceMin"
                      type="number"
                      placeholder="Precio mínimo..."
                      onChange={handleOnChange}
                      className="bg-gray-50 text-xs border-none"
                    />
                    <InputText
                      name="priceMax"
                      type="number"
                      placeholder="Precio máximo..."
                      onChange={handleOnChange}
                      className="bg-gray-50 text-xs border-none"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
          <div
            className="h-[65vh] w-full bg-gray-50 overflow-y-auto rounded-2xl p-5"
            style={{ scrollbarWidth: "none" }}
          >
            {isLoading ? (
              <div className="flex flex-col w-full gap-2">
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
                <Skeleton h="4rem" w="100%" />
              </div>
            ) : (
              <div className="w-full grid grid-cols-1 gap-2">
                {data?.length > 0 ? (
                  data.map((product: Product) => (
                    <ProductItem
                      key={product.productId}
                      selected={collection.selectedProducts.includes(
                        product.productId
                      )}
                      product={product}
                      onToggleSelect={handleToggleSelect}
                    />
                  ))
                ) : (
                  <div className="text-sm text-gray-500">
                    No hay productos disponibles
                  </div>
                )}
              </div>
            )}
          </div>
          {data?.length > 0 && (
            <PaginationVtex
              querys={querys}
              setQuerys={setQuerys}
              data={data?.length}
            />
          )}
        </div>
      }
    />
  );
}
