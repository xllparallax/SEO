import { Tab } from "../../../components/ui/tab";
import { Coins } from "lucide-react";
import { ChartData } from "../../../components/pricing/types";
import { ProductData } from "../../../pricing/price-history/types";
import { useEffect, useState } from "react";
import { createFileRoute, useLocation } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_pricing/(pricing)/pricing/price-history"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const activeTab = useLocation();

  const [products, setProducts] = useState<ProductData[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [priceHistory, setPriceHistory] = useState<ChartData[]>([]);
  const [stockHistory, setStockHistory] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [productName, setProductName] = useState("");

  useEffect(() => {
    const loadProducts = async () => {
      setIsLoading(true);
      // const data = await fetchProducts();
      // setProducts(data);

      // if (data.length > 0 && !selectedProduct) {
      //   setSelectedProduct(data[0].id);
      //   setProductName(data[0].nombre);
      // }

      setIsLoading(false);
    };

    loadProducts();
  }, []);

  useEffect(() => {
    const loadHistoryData = async () => {
      if (!selectedProduct) return;

      setIsLoading(true);

      const product = products.find((p) => p.id === selectedProduct);
      if (product) {
        setProductName(product.nombre);
      }

      // const priceData = await fetchPriceHistory(selectedProduct);
      // setPriceHistory(priceData);

      // const stockData = await fetchStockHistory(selectedProduct);
      // setStockHistory(stockData);

      setIsLoading(false);
    };

    loadHistoryData();
  }, [selectedProduct]);

  const getPriceChange = () => {
    if (priceHistory.length < 2)
      return { value: 0, percentage: 0, isUp: false };

    const firstPrice = priceHistory[0].precio;
    const lastPrice = priceHistory[priceHistory.length - 1].precio;
    const change = lastPrice - firstPrice;
    const percentage = (change / firstPrice) * 100;

    return {
      value: Math.abs(change),
      percentage: Math.abs(percentage),
      isUp: change >= 0,
    };
  };

  return (
    <div>
      <div className="w-full">
        <div className="border-b border-gray-200">
          <nav className="flex h-14 bg-white">
            <Tab
              as="link"
              to="/pricing/price-history"
              active={activeTab.pathname === "/pricing/price-history"}
            >
              Inicio
            </Tab>
          </nav>
        </div>
        <div className="relative overflow-hidden h-44 bg-linear-to-r from-indigo-500 to-indigo-600 flex flex-col items-start justify-end gap-3 px-5 py-10">
          <p className="text-3xl font-bold text-white">Historial de Precios</p>
          <span className="text-sm text-white font-semibold tracking-wide">
            Explora y analiza cómo han cambiado los precios de tus productos a
            lo largo del tiempo.
          </span>
          <Coins className="absolute -right-7 text-indigo-500" size={170} />
        </div>
      </div>
      <div className="w-full flex flex-col gap-4"></div>
    </div>
  );
}
