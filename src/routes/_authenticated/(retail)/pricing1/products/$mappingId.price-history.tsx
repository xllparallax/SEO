import { useState } from 'react'
import { useGetHistory } from '../../../../../pricing/price-history/hooks/use-get-history'
import { ProductPriceHistory } from '../../../../../pricing/price-history/components/product-price-history'
import { InfoProductPriceHistory } from '../../../../../pricing/price-history/components/info-product'
import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute(
  '/_authenticated/(retail)/pricing1/products/$mappingId/price-history',
)({
  beforeLoad: async ({ params }) => {
    const { mappingId } = params
    if (
      !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
        mappingId,
      )
    ) {
      throw redirect({
        to: '/pricing/comparison',
        replace: true,
      })
    }
    return {}
  },
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>): { mappingId: string } => {
    return {
      mappingId: search.mappingId as string,
    }
  },
})

function RouteComponent() {
  const { mappingId } = Route.useParams()

  const [dataFiltered, setDataFiltered] = useState({
    day: '',
    month: '',
    year: '',
    startDay: '',
    endDay: '',
  })

  const { data, isLoading } = useGetHistory({ mappingId })

  console.log(data)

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
      <div className="flex items-center justify-center w-full h-full gap-4">
        <InfoProductPriceHistory data={data} isLoading={isLoading} />
        <ProductPriceHistory
          data={data}
          isLoading={isLoading}
          setDataFiltered={setDataFiltered}
        />
      </div>
    </div>
  )
}
