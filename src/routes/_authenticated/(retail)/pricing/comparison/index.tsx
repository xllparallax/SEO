/* eslint-disable @typescript-eslint/no-explicit-any */
import { Label } from "../../../../../components/ui/label";
import { Button } from "../../../../../components/ui/button";
import { InputText } from "../../../../../components/ui/input-text";
import { AlertDialog } from "../../../../../components/ui/alert-dialog";
import { Download, Save } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { ComparisonTable } from "../-components/comparison-table";
import { useMemo, useState } from "react";
import { useDownloadReport } from "../-hooks/use-download-report";
import { useGetComparisonProducts } from "./-hooks/use-get-comparison-products";
import { createFileRoute, useSearch } from "@tanstack/react-router";
import { ProductFilterOptions, ProductIds, ProductSearch } from "../-types";
import { Section } from "../../../../../components/ui/section";

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing/comparison/"
)({
  component: PricinComparisionPage,
  validateSearch: (search: Record<string, unknown>): ProductSearch => {
    return {
      ids: search.ids as ProductIds,
      urls: search.urls as ProductIds,
      sale_direct: search.sale_direct as boolean,
    };
  },
});

function PricinComparisionPage() {
  const [open, setOpen] = useState<boolean>(false);
  const [reportName, setReportName] = useState<string>("");

  const handleChangeReportName = (e: React.ChangeEvent<HTMLInputElement>) => {
    setReportName(e.target.value);
  };

  const search = useSearch({
    from: "/_authenticated/(retail)/pricing/comparison/",
  });

  const ids =
    typeof search.ids === "string"
      ? (search.ids as string).split(",")
      : (search.ids as string[]);

  const urls =
    typeof search.urls === "string"
      ? (search.urls as string).split(",")
      : (search.urls as string[]);

  const sale_direct = search.sale_direct;

  const { data, isLoading } = useGetComparisonProducts({
    ids,
    urls,
    sale_direct,
  });

  const products = data?.products || [];
  const comparisonDate = data?.comparisonDate;

  const { dowloadReport, saveReport } = useDownloadReport();

  const availableMarketplaces = useMemo(
    () => ["olimpica", "exito", "falabella", "alkosto", "jumbo"],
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

  const mappingIds = products?.map((product: any) => product.mappingId) || [];

  const hasDataToExport = products && products.length > 0 && mappingIds.length > 0;

  return (
    <Section>
      <div className="flex-1 flex flex-col gap-4 h-full">
        <div className="rounded-xl bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
          <p className="text-2xl font-bold text-white">
            Comparación de Productos
          </p>
          <span className="text-xs text-white font-semibold tracking-wide">
            Compara los precios de tus productos en diferentes marketplaces.
          </span>
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-4 h-full">
        <div className="rounded-xl bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
          <p className="text-2xl font-bold text-white">
            Comparación de Productos
          </p>
          <span className="text-xs text-white font-semibold tracking-wide">
            Compara los precios de tus productos en diferentes marketplaces.
          </span>
        </div>

        <div className="flex flex-col flex-1">
          <div className="w-full flex flex-col md:flex-row gap-8 md:gap-0 items-center justify-between bg-white rounded-lg p-4 mb-6">
            <div className=" w-full flex flex-col">
              <h3 className="text-sm md:text-xs mb-6 text-gray-600 font-semibold">
                Marketplaces a comparar
              </h3>
              <div className="flex flex-wrap items-center gap-4">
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
                    <span className="text-sm md:text-xs capitalize text-gray-600">
                      {mp}
                    </span>
                  </label>
                ))}
              </div>
            </div>
            {hasDataToExport && (
              <div className="w-full justify-end flex gap-3">
                <Button
                  icon={<Download size={16} />}
                  isLoading={dowloadReport.isPending}
                  onClick={() =>
                    dowloadReport.mutate({ ids: mappingIds, sale_direct })
                  }
                  variant="outline"
                  className="px-3 py-2 text-sm md:text-xs border-green-500 text-green-500 hover:bg-green-500"
                >
                  Descargar Reporte
                </Button>
                <Button
                  icon={<Save size={16} />}
                  isLoading={saveReport.isPending}
                  onClick={() => setOpen(!open)}
                  className="px-3 py-2 text-sm md:text-xs bg-green-500 text-white hover:bg-green-600"
                >
                  Guardar Reporte
                </Button>
                <AlertDialog
                  open={open}
                  onClose={() => setOpen(false)}
                  className="h-auto w-96"
                  title="Guardar Reporte"
                  description={
                    <div className="w-full mt-4">
                      <AnimatePresence mode="wait">
                        <div className="flex flex-col mb-5">
                          <Label>Nombre del informe</Label>
                          <InputText
                            name="name"
                            value={reportName}
                            onChange={handleChangeReportName}
                            className="border-none bg-gray-100 text-xs"
                            placeholder="Nombre del informe"
                          />
                        </div>
                        <div className="flex w-full items-center justify-end">
                          <Button
                            isLoading={saveReport.isPending}
                            onClick={() =>
                              saveReport.mutate({
                                name: reportName,
                                ids: mappingIds,
                                sale_direct,
                              })
                            }
                            className="px-3 py-1.5 text-xs"
                          >
                            Guardar
                          </Button>
                        </div>
                      </AnimatePresence>
                    </div>
                  }
                ></AlertDialog>
              </div>
            )}
          </div>
          <ComparisonTable
            products={products}
            isLoading={isLoading}
            selectedMarketplaces={sortedSelectedMarketplaces}
            comparisonDate={comparisonDate}
          />
        </div>
      </div>
    </Section>
  );
}
