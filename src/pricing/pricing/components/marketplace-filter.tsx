/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/ban-ts-comment */
/* eslint-disable react-hooks/exhaustive-deps */
import { Label } from "../../../components/ui/input";
import { Select } from "../../../components/ui/select";
import { Skeleton } from "../../../components/ui/skeleton";
import { useRouter } from "@tanstack/react-router";
import { useGetMarketplace } from "../hooks/use-get-marketplace";
import { useEffect, useState } from "react";
import { Button } from "../../../components/ui/button";
import { X } from "lucide-react";

export function MarketplaceFilterPricing({
  marketplace,
}: {
  marketplace: string;
}) {
  const router = useRouter();
  const [selectedMarketplace, setSelectedMarketplace] = useState(marketplace);

  const { data, isLoading } = useGetMarketplace();

  const options = data
    ? data.map((item: { id: string; name: string }) => ({
        value: item.id,
        label: item.name,
      }))
    : [];

  const handleChange = (value: string) => {
    setSelectedMarketplace(value);
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      //@ts-ignore
      router.navigate({
        search: ((prev: any) => {
          const newSearch = { ...prev };
          if (selectedMarketplace) {
            newSearch.marketplace = selectedMarketplace;
          } else {
            delete newSearch.marketplace;
          }
          return newSearch;
          //@ts-ignore
        }) as (typeof router.navigate.arguments)[0]["search"],
      });
    }, 500);

    return () => clearTimeout(handler);
  }, [selectedMarketplace, router]);

  useEffect(() => {
    if (marketplace && marketplace !== selectedMarketplace) {
      setSelectedMarketplace(marketplace);
    }
  }, [marketplace]);

  return (
    <div className="flex flex-col flex-1 gap-1 w-auto items-start justify-start p-2">
      <Label>Marketplace</Label>
      {isLoading ? (
        <Skeleton w="36" h="8" />
      ) : (
        <div className="w-full relative">
          <Select
            options={options}
            value={selectedMarketplace}
            onChange={handleChange}
            placeholder="Seleccione una opción"
            className="w-full bg-gray-50 p-2 capitalize"
          />
          {selectedMarketplace !== "" && (
            <Button
              onClick={() => setSelectedMarketplace("")}
              className="absolute right-8 top-1/2 -translate-y-1/2 rounded-full p-1 bg-transparent hover:bg-gray-200"
            >
              <X size={16} className="text-gray-400" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
