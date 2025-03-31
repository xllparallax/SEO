import { Label } from "../../../components/ui/input";
import { Select } from "../../../components/ui/select";
import { useGetMarketplace } from "../hooks/use-get-marketplace";
import { useState } from "react";
import { Skeleton } from "../../../components/ui/skeleton";

export function MarketplaceFilterPricing({
  marketplace,
}: {
  marketplace: string;
}) {
  // const router = useRouter();
  const [selectedMarketplace, setSelectedMarketplace] = useState(marketplace);

  const { data, isLoading } = useGetMarketplace();

  const handleChange = (value: string) => {
    setSelectedMarketplace(value);
  };

  // useEffect(() => {
  //   const handler = setTimeout(() => {
  //     router.navigate({
  //       search: ((prev) => {
  //         const newSearch = { ...prev };
  //         if (selectedMarketplace) {
  //           newSearch.marketplace = selectedMarketplace;
  //         } else {
  //           delete newSearch.marketplace;
  //         }
  //         return newSearch;
  //       }) as (typeof router.navigate.arguments)[0]["search"],
  //     });
  //   }, 500);

  //   return () => clearTimeout(handler);
  // }, [selectedMarketplace, router]);

  // useEffect(() => {
  //   if (marketplace !== selectedMarketplace) {
  //     setSelectedMarketplace(marketplace);
  //   }
  // }, [marketplace]);

  return (
    <div className="flex flex-col gap-1 w-auto items-start justify-start p-2">
      <Label>Marketplace</Label>
      {isLoading ? (
        <Skeleton w="36" h="8" />
      ) : (
        <Select
          options={data}
          value={selectedMarketplace}
          onChange={handleChange}
          placeholder="Seleccione una opción"
          className="w-44 bg-gray-50 p-2"
        />
      )}
    </div>
  );
}
