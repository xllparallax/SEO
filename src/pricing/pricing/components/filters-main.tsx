import { useRouter } from "@tanstack/react-router";
import { Select, Option } from "../../../components/ui/select";
import { useState, useEffect } from "react";
import { Label } from "../../../components/ui/input";

export function FiltersMainPricing({ category }: { category: string }) {
  const router = useRouter();
  const [selectedCategory, setSelectedCategory] = useState(category);

  const options: Option[] = [
    { value: "", label: "Todos" },
    { value: "1", label: "Mercado Libre" },
    { value: "2", label: "Olimpica" },
  ];

  const handleChange = (value: string) => {
    setSelectedCategory(value);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      router.navigate({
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
    <div className="flex flex-col gap-5 w-auto">
      <h2></h2>
      <div className="flex flex-col gap-1 w-auto items-start justify-start p-2">
        <Label>Categorías</Label>
        <Select
          options={options}
          value={selectedCategory}
          onChange={handleChange}
          placeholder="Seleccione una opción"
          className="w-36"
        />
      </div>
    </div>
  );
}
