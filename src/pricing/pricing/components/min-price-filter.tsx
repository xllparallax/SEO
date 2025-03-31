/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable react-hooks/exhaustive-deps */
import { useRouter } from "@tanstack/react-router";
import { InputText, Label } from "../../../components/ui/input";
import { useEffect, useState } from "react";

export function MinPriceFilterPricing({ minPrice }: { minPrice: string }) {
  const router = useRouter();
  const [value, setValue] = useState(minPrice);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      router.navigate({
        //@ts-ignore
        search: (prev) => {
          const newSearch = { ...prev };
          if (value) {
            newSearch.minPrice = value;
          } else {
            delete newSearch.minPrice;
          }
          return newSearch;
        },
      });
    }, 500);

    return () => clearTimeout(handler);
  }, [value, router]);

  useEffect(() => {
    if (minPrice !== value) {
      setValue(minPrice);
    }
  }, [minPrice]);

  return (
    <div className="flex flex-col flex-1 gap-1 w-auto items-start justify-start p-2">
      <Label>Precio Minimo</Label>
      <InputText
        value={value}
        type="number"
        onChange={handleChange}
        className="w-full p-3 bg-gray-50 border-none text-xs"
        placeholder="Ingrsar precio..."
      />
    </div>
  );
}
