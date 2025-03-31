import {
  useSearch,
  useNavigate,
  createFileRoute,
} from "@tanstack/react-router";
import { useState } from "react";

type PricingFilterProps = {
  name: string;
  category: string;
  marketplace: string;
  page: string;
  minPrice: string;
  maxPrice: string;
};

export const Route = createFileRoute("/_layout/(pricing)/pricing/dashboard")({
  component: RouteComponent,
  validateSearch: (search: Record<string, unknown>): PricingFilterProps => {
    return {
      name: search.name as string,
      category: search.category as string,
      marketplace: search.marketplace as string,
      page: search.page as string,
      minPrice: search.minPrice as string,
      maxPrice: search.maxPrice as string,
    };
  },
});

function RouteComponent() {
  //   const navigate = useNavigate();
  //   const filters = useSearch({ from: "/_layout/(pricing)/pricing/" });

  //   const [selectedProductIds, setSelectedProductIds] = useState<number[]>([]);
  //   const [quantityProducts, setQuantityProducts] = useState<string>("5");
  //   const [showFilters, setShowFilters] = useState<boolean>(false);

  return <div>Hello "/_layout/(pricing)/pricing/dashboard"!</div>;
}
