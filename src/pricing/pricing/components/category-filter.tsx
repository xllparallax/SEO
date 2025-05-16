/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Label } from "../../../components/ui/input";
import { Select } from "../../../components/ui/select";
import { Skeleton } from "../../../components/ui/skeleton";
import { useRouter } from "@tanstack/react-router";
import { useGetCategory } from "../hooks/use-get-category";
import { useState, useEffect } from "react";
import { Button } from "../../../components/ui/button";
import { X } from "lucide-react";

export function CategoryFilterPricing({ category }: { category: string }) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(category);

  const { data, isLoading } = useGetCategory();

  const categoryNameMap: Record<string, string> = {
    AIRES_ACONDICIONADOS: "Aires Acondicionados",
    NEVERAS: "Neveras",
    TELEVISORES: "Televisores",
  };

  const options = data
    ? data.map((item: { id: string; name: string }) => ({
        value: item.id,
        label: categoryNameMap[item.name] || item.name,
      }))
    : [];

  const handleChange = (value: string) => {
    setSelectedCategory(value);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      router.navigate({
        //@ts-ignore
        search: (prev) => {
          const newSearch = { ...prev };
          if (selectedCategory) {
            newSearch.category = selectedCategory;
          } else {
            delete newSearch.category;
          }
          return newSearch;
        },
      });
    }, 500);

    return () => clearTimeout(handler);
  }, [selectedCategory, router]);

  useEffect(() => {
    if (category && category !== selectedCategory) {
      setSelectedCategory(category);
    }
  }, [category]);

  return (
    <div className="flex flex-col flex-1 gap-1 w-auto items-start justify-start p-2">
      <Label>Categorías</Label>
      {isLoading ? (
        <Skeleton w="36" h="8" />
      ) : (
        <div className="w-full relative">
          <Select
            options={options}
            value={selectedCategory}
            onChange={handleChange}
            placeholder="Seleccione una opción"
            className="w-full bg-gray-50 p-2"
          />
          {selectedCategory !== "" && (
            <Button
              onClick={() => {
                setSelectedCategory("");
              }}
              className="absolute right-8 rounded-full top-1/2 -translate-y-1/2 p-1 bg-transparent hover:bg-gray-200"
            >
              <X size={16} className="text-gray-400" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
