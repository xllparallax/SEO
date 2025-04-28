/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
import { Label } from "../../../components/ui/input";
import { useState } from "react";
import { useRouter } from "@tanstack/react-router";

export function FilterMarketplaceOlimpica({
  all_marketplaces,
}: {
  all_marketplaces: boolean;
}) {
  const router = useRouter();
  const [value, setValue] = useState(all_marketplaces);

  const handleChange = (event: any) => {
    setValue(event.target.checked);
    router.navigate({
      //@ts-ignore
      search: (prev: any) => {
        const newSearch = { ...prev };
        if (event.target.checked) {
          newSearch.all_marketplaces = event.target.checked;
        } else {
          delete newSearch.all_marketplaces;
        }
        return newSearch;
      },
    });
  };

  return (
    <div className="flex flex-col flex-1 gap-1 w-auto items-start justify-start p-2">
      <Label>Todos los marketplaces</Label>
      <label className="relative inline-flex items-center cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={handleChange}
          className="sr-only peer"
        />
        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
      </label>
    </div>
  );
}
