import { createFileRoute, redirect } from "@tanstack/react-router";
import { useGetHistory } from "../-hooks/use-get-history";
import { InfoProductPriceHistory } from "./-components/info-product";
import { ProductPriceHistory } from "./-components/product-price-history";

export const Route = createFileRoute(
  "/_authenticated/(retail)/pricing/products/$mappingId/price-history"
)({
  beforeLoad: async ({ params }) => {
    const { mappingId } = params;
    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        mappingId
      )
    ) {
      throw redirect({
        to: "/pricing/comparison",
        replace: true,
      });
    }
    return {};
  },
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>): { mappingId: string } => {
    return {
      mappingId: search.mappingId as string,
    };
  },
});

function RouteComponent() {
  const { mappingId } = Route.useParams();

  const { data, isLoading, error } = useGetHistory({ mappingId });

  // Log para depuración
  console.log('Price History Data:', {
    mappingId,
    data,
    isLoading,
    error,
    hasTimeline: data?.timeline?.length > 0,
    hasCurrentPrices: data?.currentPrices?.length > 0
  });

  return (
    <div className="p-6 flex-1 flex flex-col h-full overflow-y-auto gap-4">
      <div className="bg-linear-to-r rounded-xl from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
        <div className="w-full flex flex-col gap-3">
          <p className="text-2xl font-bold text-white">Historial de Precios</p>
          <span className="text-xs text-white font-semibold tracking-wide">
            Consulta y analiza el historial de precios de tus productos en
            distintos marketplaces.
          </span>
        </div>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg">
          <p className="font-medium">Error al cargar los datos</p>
          <p className="text-sm mt-1">{error.message || 'Ocurrió un error al obtener el historial de precios'}</p>
        </div>
      )}
      
      {!error && (
        <div className="flex items-center justify-center w-full h-full gap-4">
          <InfoProductPriceHistory data={data} isLoading={isLoading} />
          <ProductPriceHistory data={data || {}} isLoading={isLoading} />
        </div>
      )}
    </div>
  );
}
