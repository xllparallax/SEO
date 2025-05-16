/* eslint-disable @typescript-eslint/ban-ts-comment */
import { useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export function SellersFilterPricing({
  officialSeller,
}: {
  officialSeller: boolean;
}) {
  const router = useRouter();
  const [value, setValue] = useState<boolean>(officialSeller ?? false);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.checked);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      router.navigate({
        // @ts-ignore
        search: (prev: Record<string, unknown>) => {
          const newSearch = { ...prev };
          if (value) {
            newSearch.officialSeller = true;
          } else {
            delete newSearch.officialSeller;
          }
          return newSearch;
        },
      });
    }, 500);

    return () => clearTimeout(handler);
  }, [value, router]);

  useEffect(() => {
    setValue(officialSeller ?? false);
  }, [officialSeller]);

  return (
    <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={value}
          onChange={handleChange}
          className="h-4 w-4 rounded-sm text-indigo-600 focus:ring-indigo-500"
        />
        <span className="text-xs text-gray-600 peer-checked:text-indigo-600">
          Vendedor Oficial
        </span>
      </label>
    </div>
  );
}
