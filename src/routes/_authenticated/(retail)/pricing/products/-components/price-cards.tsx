import { StatsCard } from "../../../../../../components/ui/stats-card";
import { BanknoteIcon } from "lucide-react";
import { PropsDataHistorical } from "./product-price-history";

interface Props {
  data: PropsDataHistorical;
  isLoading: boolean;
}

const formatCurrency = (value: number | null | undefined) => {
  if (value === null || value === undefined || isNaN(value)) {
    return "No disponible";
  }
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(value);
};

export function PricesCardsPricing({ data, isLoading }: Props) {
  console.log("[PricesCardsPricing] Rendering with data:", {
    data,
    isLoading,
    summary: data?.summary,
    currentPriceRange: data?.summary?.currentPriceRange,
    historicalPriceRange: data?.summary?.priceRange,
  });

  return (
    <div className="w-full space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <CurrentLowestPrice data={data} isLoading={isLoading} />
        <CurrentHighestPrice data={data} isLoading={isLoading} />
        <HistoricalLowestPrice data={data} isLoading={isLoading} />
        <HistoricalHighestPrice data={data} isLoading={isLoading} />
      </div>
    </div>
  );
}

function CurrentLowestPrice({ isLoading, data }: Props) {
  const lowestPrice = data?.summary?.currentPriceRange?.lowest;
  const percentageDiff = data?.summary?.currentPriceRange?.percentageDifference;
  // const date = lowestPrice?.date
  //   ? new Date(lowestPrice.date).toLocaleDateString("es-CO", {
  //       day: "numeric",
  //       month: "short",
  //     })
  //   : "";

  return (
    <StatsCard
      isLoading={isLoading}
      title="Precio Actual Menor"
      value={isLoading ? "" : formatCurrency(lowestPrice?.price)}
      change={percentageDiff ? `-${percentageDiff}%` : ""}
      trend="down_green"
      icon={<BanknoteIcon size={16} className="text-green-500" />}
      bgColor="bg-green-50"
      // description={lowestPrice ? `${lowestPrice.marketplace} • ${date}` : ""}
    />
  );
}

function CurrentHighestPrice({ isLoading, data }: Props) {
  const highestPrice = data?.summary?.currentPriceRange?.highest;
  const priceDifference = data?.summary?.currentPriceRange?.difference;
  // const date = highestPrice?.date
  //   ? new Date(highestPrice.date).toLocaleDateString("es-CO", {
  //       day: "numeric",
  //       month: "short",
  //     })
  //   : "";

  return (
    <StatsCard
      isLoading={isLoading}
      title="Precio Actual Mayor"
      value={isLoading ? "" : formatCurrency(highestPrice?.price)}
      change={priceDifference ? `+${formatCurrency(priceDifference)}` : ""}
      trend="up_red"
      icon={<BanknoteIcon size={16} className="text-red-500" />}
      bgColor="bg-red-50"
      // description={highestPrice ? `${highestPrice.marketplace} • ${date}` : ""}
    />
  );
}

function HistoricalLowestPrice({ isLoading, data }: Props) {
  const lowestPrice = data?.summary?.priceRange?.lowest;
  const date = lowestPrice?.date
    ? new Date(lowestPrice.date).toLocaleDateString("es-CO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <StatsCard
      isLoading={isLoading}
      title="Precio Histórico Más Bajo"
      value={isLoading ? "" : formatCurrency(lowestPrice?.price)}
      change={date}
      trend="down_green"
      icon={<BanknoteIcon size={16} className="text-blue-500" />}
      bgColor="bg-blue-50"
      description={lowestPrice ? `${lowestPrice.marketplace}` : ""}
    />
  );
}

function HistoricalHighestPrice({ isLoading, data }: Props) {
  const highestPrice = data?.summary?.priceRange?.highest;
  const date = highestPrice?.date
    ? new Date(highestPrice.date).toLocaleDateString("es-CO", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";

  return (
    <StatsCard
      isLoading={isLoading}
      title="Precio Histórico Más Alto"
      value={isLoading ? "" : formatCurrency(highestPrice?.price)}
      change={date}
      trend="up"
      icon={<BanknoteIcon size={16} className="text-orange-500" />}
      bgColor="bg-orange-50"
      description={highestPrice ? `${highestPrice.marketplace}` : ""}
    />
  );
}
