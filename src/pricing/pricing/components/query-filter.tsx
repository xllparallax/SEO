/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useRouter } from "@tanstack/react-router";
import { InputSearch } from "../../../components/ui/input-search";
import { useState, useEffect } from "react";

export function QueryFilterPricing({ name }: { name: string }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(name);

  useEffect(() => {
    setSearchQuery(name);
  }, [name]);

  useEffect(() => {
    const handler = setTimeout(() => {
      //@ts-ignore
      router.navigate({
        //@ts-ignore
        search: (prev: any) => {
          if (searchQuery) {
            return { ...prev, name: searchQuery };
          } else {
            const newParams = { ...prev };
            delete newParams.name;
            return newParams;
          }
        },
      });
    }, 500);

    return () => clearTimeout(handler);
  }, [searchQuery]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleClear = () => {
    setSearchQuery("");
  };

  return (
    <InputSearch
      searchQuery={searchQuery}
      onClear={handleClear}
      onChange={handleChange}
      placeholder="Buscar por nombre o referencia..."
      bgInput="bg-white"
    />
  );
}
