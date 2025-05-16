import { Cards } from "../../../components/ui/cards";
import { Button } from "../../../components/ui/button";
import { Section } from "../../../components/ui/section";
import { useState } from "react";
import { LineChart } from "../../../components/blogs/index/line-chart";
import { BannerTitle } from "../../../components/ui/banner";
import { InputSearch } from "../../../components/ui/input-search";
import { ViewGridBlogs } from "../../../components/blogs/index/view-grid";
import { ViewListBlogs } from "../../../components/blogs/index/view-list";
import { createFileRoute } from "@tanstack/react-router";
import { MostPopularBlogs } from "../../../components/blogs/index/most-popular";
import { PublicationStatus } from "../../../components/blogs/index/publication-status";
import { QuantityProductsPricing } from "../../../pricing/pricing/components/quantity-products";
import {
  Text,
  List,
  Grid,
  Globe,
  Filter,
  BookCheck,
  CaseSensitive,
} from "lucide-react";

export const Route = createFileRoute("/_layout/(blogs)/blogs/")({
  component: RouteComponent,
});

function RouteComponent() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [quantityProducts, setQuantityProducts] = useState<string>("10");

  const handleChangeView = (view: "grid" | "list") => {
    return setView(view);
  };

  return (
    <Section>
      <BannerTitle
        title="Blogs"
        description="Administra tus blogs y potencia tu contenido digital"
        icon={<Text size={100} />}
        aria-label="Blogs"
      />
      <div className="flex items-center justify-between h-auto w-full p-5 bg-white rounded-xl">
        <h2
          className="text-sm text-gray-500 font-semibold"
          aria-label="Dashboard"
        >
          Dashboard
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-auto w-full">
        <Cards
          title="Total de Blogs"
          icon={<Text size={18} className="text-fuchsia-500" />}
          iconBg="bg-fuchsia-100"
          value={10}
        />
        <Cards
          title="Publicados"
          icon={<BookCheck size={18} className="text-green-600" />}
          iconBg="bg-green-100"
          value={10}
        />
        <Cards
          title="Palabras Promedio"
          icon={<CaseSensitive size={18} className="text-purple-500" />}
          iconBg="bg-purple-100"
          value={10}
        />
        <Cards
          title="Puntuación SEO"
          icon={<Globe size={18} className="text-indigo-500" />}
          iconBg="bg-indigo-100"
          value={10}
        />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 h-auto w-full">
        <LineChart />
        <PublicationStatus />
        <MostPopularBlogs />
      </div>
      <div className="sticky -top-5 flex items-center justify-between h-auto w-full border border-indigo-500 p-5 bg-white rounded-xl z-10">
        <h2
          className="text-sm text-gray-500 font-semibold"
          aria-label="Dashboard"
        >
          Mis Blogs
        </h2>
        <div className="flex items-center justify-center gap-4">
          <InputSearch
            searchQuery=""
            placeholder="Buscar blogs..."
            aria-label="Buscar blogs"
          />
          <Button
            variant="outline"
            className="flex items-center justify-center w-8 h-8 border border-gray-200 hover:bg-gray-50"
            aria-label="Filtrar"
          >
            <Filter size={15} className="text-gray-700" />
          </Button>
          <div className="flex items-center justify-center h-8 w-auto">
            <Button
              variant="outline"
              onClick={() => handleChangeView("grid")}
              className={`flex items-center justify-center h-full w-8 border ${view === "grid" ? "bg-indigo-500 border-indigo-500 hover:bg-indigo-600" : "bg-white border-gray-200 hover:bg-gray-50"} rounded-l-lg rounded-r-none`}
              aria-label="Cambiar a vista de grilla"
            >
              <Grid
                size={15}
                className={`${view === "grid" ? "text-white" : "text-gray-700"}`}
                aria-hidden
              />
            </Button>
            <Button
              variant="outline"
              onClick={() => handleChangeView("list")}
              className={`flex items-center justify-center h-full w-8 border ${view === "list" ? "bg-indigo-500 border-indigo-500 hover:bg-indigo-600" : "bg-white border-gray-200 hover:bg-gray-50"} rounded-r-lg rounded-l-none`}
              aria-label="Cambiar a vista de lista"
            >
              <List
                size={15}
                className={`${view === "list" ? "text-white" : "text-gray-700"}`}
                aria-hidden
              />
            </Button>
          </div>
          <QuantityProductsPricing
            quantity={quantityProducts}
            setQuantity={setQuantityProducts}
          />
        </div>
      </div>
      {view === "grid" ? <ViewGridBlogs /> : <ViewListBlogs />}
    </Section>
  );
}
