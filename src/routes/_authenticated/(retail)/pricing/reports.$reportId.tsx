import { Button } from "../../../../components/ui/button";
import { Download } from "lucide-react";
import { useGetReport } from "../../../../pricing/comparison/hooks/user-get-report";
import { ComparisonTable } from "../../../../pricing/comparison/components/comparision-table";
import { useMemo, useState } from "react";
import { useDownloadReport } from "../../../../pricing/comparison/hooks/use-dowload-report";
import { ProductFilterOptions } from "../../../../components/pricing/types";
import { createFileRoute, redirect } from "@tanstack/react-router";

interface Params {
  reportId: string;
}

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing/reports/$reportId"
)({
  beforeLoad: async ({ params }) => {
    const { reportId } = params;

    if (!/^\d+$/.test(reportId)) {
      throw redirect({
        to: "/pricing/comparison",
        replace: true,
      });
    }

    return {};
  },
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>): Params => {
    return {
      reportId: search.reportId as string,
    };
  },
});

function RouteComponent() {
  const { reportId } = Route.useParams();
  const { isLoading, data } = useGetReport(reportId);

  const mappingIds = data?.map((p: any) => p.mappingId);

  const { dowloadReport } = useDownloadReport();

  const availableMarketplaces = useMemo(
    () => [
      "olimpica",
      // "mercadolibre",
      "exito",
      "falabella",
      "alkosto",
      "jumbo",
    ],
    []
  );

  const [filters, setFilters] = useState<ProductFilterOptions>({
    marketplace: availableMarketplaces,
  });

  const sortedSelectedMarketplaces = useMemo(
    () =>
      availableMarketplaces.filter((mp) =>
        filters.marketplace ? filters.marketplace.includes(mp) : false
      ),
    [availableMarketplaces, filters.marketplace]
  );

  return (
    <div className="p-6 flex-1 flex flex-col gap-4">
      <div className="rounded-xl bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <p className="text-2xl font-bold text-white">
          Comparación de Productos
        </p>
        <span className="text-xs text-white font-semibold tracking-wide">
          Compara los precios de tus productos en diferentes marketplaces.
        </span>
      </div>
      <div className="flex flex-col flex-1 gap-5">
        <div className="bg-white p-4">
          <h3 className="text-xs mb-6 text-gray-600 font-semibold">
            Marketplaces a comparar
          </h3>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              {availableMarketplaces.map((mp) => (
                <label
                  key={mp}
                  className="inline-flex items-center space-x-2 cursor-pointer p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
                >
                  <input
                    type="checkbox"
                    className="form-checkbox h-4 w-4 text-indigo-600 transition-colors duration-200"
                    checked={
                      mp === "Olímpica" ||
                      (filters.marketplace
                        ? filters.marketplace.includes(mp)
                        : false)
                    }
                    disabled={mp === "olimpica"}
                    onChange={(e) => {
                      if (mp === "olimpica") return;
                      if (e.target.checked) {
                        setFilters((prev) => ({
                          ...prev,
                          marketplace: [...(prev.marketplace || []), mp],
                        }));
                      } else {
                        setFilters((prev) => ({
                          ...prev,
                          marketplace: (prev.marketplace || []).filter(
                            (m) => m !== mp
                          ),
                        }));
                      }
                    }}
                  />
                  <span className="text-xs capitalize text-gray-600">{mp}</span>
                </label>
              ))}
            </div>
            <Button
              icon={<Download size={16} />}
              isLoading={dowloadReport.isPending}
              onClick={() =>
                dowloadReport.mutate({
                  ids: mappingIds,
                  sale_direct: data?.[0]?.sale_direct || false,
                })
              }
              className="px-3 py-2 text-xs bg-green-500 text-white hover:bg-green-600"
            >
              Descargar Reporte
            </Button>
          </div>
        </div>
        <ComparisonTable
          products={data}
          isLoading={isLoading}
          selectedMarketplaces={sortedSelectedMarketplaces}
        />
      </div>
    </div>
  );
}
