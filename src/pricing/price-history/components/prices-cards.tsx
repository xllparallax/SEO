import { Skeleton } from "../../../components/ui/skeleton";
import { StatsCard } from "../../../components/user/profile/stats-card";
import { PropsDataHistorical } from "./product-price-history";
import { BanknoteIcon, History } from "lucide-react";

interface Props {
  data: PropsDataHistorical;
  isLoading: boolean;
}

const formatCurrency = (value: number | null) => {
  if (value === null) return "No disponible";
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    minimumFractionDigits: 0,
  }).format(value);
};

export function PricesCardsPricing({ data, isLoading }: Props) {
  return (
    <div className="w-full grid grid-cols-4 gap-4">
      <CurrentLowestPrice data={data} isLoading={isLoading} />
      <CurrentHighestPrice data={data} isLoading={isLoading} />
      {/* <HistoricalLowestPrice data={data} isLoading={isLoading} />
      <HistoricalHighestPrice data={data} isLoading={isLoading} /> */}
    </div>
  );
}

function CurrentLowestPrice({ isLoading, data }: Props) {
  return (
    <StatsCard
      title="Precio Actual Menor"
      value={
        isLoading ? (
          <Skeleton w="3rem" h="3rem" />
        ) : (
          `${formatCurrency(data?.priceRange.lowestPrice.price)}`
        )
      }
      change={`-${data?.priceRange.lowestPrice.percentageDifference}%`}
      trend="down_green"
      icon={<BanknoteIcon size={16} className="text-green-500" />}
      bgColor="bg-green-100"
      description={`${data?.priceRange.lowestPrice.marketplace}`}
    />
  );
}

function CurrentHighestPrice({ isLoading, data }: Props) {
  return (
    <StatsCard
      title="Precio Actual Mayor"
      value={
        isLoading ? (
          <Skeleton w="3rem" h="3rem" />
        ) : (
          `${formatCurrency(data?.priceRange.highestPrice.price)}`
        )
      }
      change={`${formatCurrency(data?.priceRange.highestPrice.priceDifference)}`}
      trend="up_red"
      icon={<BanknoteIcon size={16} className="text-red-500" />}
      bgColor="bg-red-100"
      description={`más caro, ${data?.priceRange.highestPrice.marketplace}`}
    />
  );
}

// function HistoricalLowestPrice({ isLoading, data }: Props) {
//   return (
//     <StatsCard
//       title="Precio Historico Menor"
//       value={isLoading ? <Skeleton w="3rem" h="3rem" /> : "DATOS"}
//       change="+DATOS%"
//       trend="up_red"
//       icon={<History size={16} className="text-green-700" />}
//       bgColor="bg-green-200"
//       //   description="vs mes anterior"
//     />
//   );
// }

// function HistoricalHighestPrice({ isLoading, data }: Props) {
//   return (
//     <StatsCard
//       title="Precio Historico Menor"
//       value={isLoading ? <Skeleton w="3rem" h="3rem" /> : "DATOS"}
//       change="+DATOS%"
//       trend="up_red"
//       icon={<History size={16} className="text-red-700" />}
//       bgColor="bg-red-200"
//       //   description="vs mes anterior"
//     />
//   );
// }
