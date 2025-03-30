import { useQuery } from "@tanstack/react-query";
import { createFileRoute, Link, useSearch } from "@tanstack/react-router";
import { ComparisonTable } from "../../../pricing/comparison/components/comparision-table";
import { Button } from "../../../components/ui/button";
import { ChevronLeft, FileClock, Save } from "lucide-react";

type ProductIds = string;

type ProductSearch = {
  ids: ProductIds;
};

export const Route = createFileRoute("/_layout/(pricing)/pricing/comparison")({
  component: PricinComparisionPage,
  validateSearch: (search: Record<string, unknown>): ProductSearch => {
    return {
      ids: search.ids as ProductIds,
    };
  },
});

const useComparisonProducts = (ids: ProductIds) => {
  return useQuery({
    queryKey: ["get-products-comparison", ids],
    queryFn: async () => {
      const params = new URLSearchParams({ ids });

      const response = await fetch(
        `http://localhost:3000/pricing/products/comparison?${params}`
      );

      if (!response.ok) {
        throw new Error("Error fetching product comparison data");
      }

      const data = await response.json();
      return data.data;
    },
  });
};

function PricinComparisionPage() {
  const search = useSearch({
    from: "/_layout/(pricing)/pricing/comparison",
  });

  const { data, isLoading } = useComparisonProducts(search.ids);

  return (
    <>
      {!isLoading && (
        <div className="flex flex-col gap-4 flex-1 justify-center items-center p-6">
          <div className="w-full flex justify-between">
            <h2 className="font-bold text-3xl">Comparación de productos</h2>
            <div className="flex gap-2">
              <Button icon={<FileClock size={16} />}>Mis Informes</Button>
              <Button icon={<Save size={16} />}>Guardar Informe</Button>
            </div>
          </div>
          <ComparisonTable products={data} />
        </div>
      )}
    </>
  );
}
