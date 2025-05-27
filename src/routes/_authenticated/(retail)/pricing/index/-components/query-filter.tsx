import { useRouter } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { InputSearch } from "../../../../../../components/ui/search-input";

export function QueryFilterPricing({ name }: { name: string }) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState(name);

  console.log({ name });

  useEffect(() => {
    setSearchQuery(name);
  }, [name]);

  useEffect(() => {
    if (!searchQuery) {
      setSearchQuery("");
      //@ts-ignore
      router.navigate({
        //@ts-ignore
        search: (prev: any) => {
          const newParams = { ...prev };
          delete newParams.name;
          return newParams;
        },
      });
      return;
    }

    const handler = setTimeout(() => {
      //@ts-ignore
      router.navigate({
        //@ts-ignore
        search: (prev: any) => {
          if (searchQuery) {
            return { name: searchQuery };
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
      placeholder="Buscar por referencia..."
      bgInput="bg-white"
    />
  );
}
