/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Label } from "../../../components/ui/input";
import { Select } from "../../../components/ui/select";
import { Skeleton } from "../../../components/ui/skeleton";
import { useRouter } from "@tanstack/react-router";
import { useGetCategory } from "../hooks/use-get-category";
import { useState, useEffect } from "react";

export function CategoryFilterPricing({ category }: { category: string }) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(category);

  const { data, isLoading } = useGetCategory();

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
    if (category !== selectedCategory) {
      setSelectedCategory(category);
    }
  }, [category]);

  return (
    <div className="flex flex-col gap-1 w-auto items-start justify-start p-2">
      <Label>Categorías</Label>
      {isLoading ? (
        <Skeleton w="36" h="8" />
      ) : (
        <Select
          options={data}
          value={selectedCategory}
          onChange={handleChange}
          placeholder="Seleccione una opción"
          className="w-44 bg-gray-50 p-2"
        />
      )}
    </div>
  );
}
