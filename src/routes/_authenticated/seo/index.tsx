import {
  Text,
  List,
  Grid,
  Globe,
  Filter,
  BookCheck,
  CaseSensitive,
} from "lucide-react";
import { Cards } from "./content/generate/-components/cards";
import { Banner } from "../../../components/ui/banner";
import { Button } from "../../../components/ui/button";
import { Section } from "../../../components/ui/section";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { apiClient } from "../../../http";
import { InputSearch } from "../../../components/ui/search-input";
import { ContentGrid } from "./content/generate/-components/view-grid";
import { ContentList } from "./content/generate/-components/view-list";
import { useTranslation } from "react-i18next";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/seo/")({
  component: RouteComponent,
});

function RouteComponent() {
  const { t } = useTranslation(["seo"]);
  const [view, setView] = useState<"grid" | "list">("grid");

  const handleChangeView = (view: "grid" | "list") => {
    return setView(view);
  };

  const { data: contents } = useQuery({
    queryKey: ["content"],
    queryFn: async () => {
      const response = await apiClient.get("/content");

      return response.data.data;
    },
  });

  return (
    <Section>
      <Banner
        title={t("seo:banner.title")}
        description={t("seo:banner.description")}
        bgBlur="blue"
        aria-label={t("seo:banner.title")}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 h-auto w-full">
        <Cards
          title={t("seo:stats.totalBlogs")}
          icon={
            <Text
              size={18}
              className="text-fuchsia-500 dark:text-fuchsia-800"
            />
          }
          iconBg="bg-fuchsia-100 dark:bg-fuchsia-200"
          value={10}
        />
        <Cards
          title={t("seo:stats.published")}
          icon={
            <BookCheck
              size={18}
              className="text-green-600 dark:text-green-800"
            />
          }
          iconBg="bg-green-100 dark:bg-green-200"
          value={10}
        />
        <Cards
          title={t("seo:stats.averageWords")}
          icon={
            <CaseSensitive
              size={18}
              className="text-purple-500 dark:text-purple-800"
            />
          }
          iconBg="bg-purple-100 dark:bg-purple-200"
          value={10}
        />
        <Cards
          title={t("seo:stats.seoScore")}
          icon={
            <Globe size={18} className="text-indigo-500 dark:text-indigo-800" />
          }
          iconBg="bg-indigo-100 dark:bg-indigo-200"
          value={10}
        />
      </div>
      <div className="sticky -top-5 flex items-center justify-between h-auto w-full p-5 bg-white rounded-xl z-10">
        <InputSearch
          searchQuery=""
          placeholder="Buscar blogs..."
          aria-label="Buscar blogs"
        />
        <div className="flex gap-4">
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
              className={`flex items-center justify-center h-full w-8 border ${
                view === "grid"
                  ? "bg-indigo-500 border-indigo-500 hover:bg-indigo-600"
                  : "bg-white border-gray-200 hover:bg-gray-50"
              } rounded-l-lg rounded-r-none`}
              aria-label="Cambiar a vista de grilla"
            >
              <Grid
                size={15}
                className={`${
                  view === "grid" ? "text-white" : "text-gray-700"
                }`}
                aria-hidden
              />
            </Button>
            <Button
              variant="outline"
              onClick={() => handleChangeView("list")}
              className={`flex items-center justify-center h-full w-8 border ${
                view === "list"
                  ? "bg-indigo-500 border-indigo-500 hover:bg-indigo-600"
                  : "bg-white border-gray-200 hover:bg-gray-50"
              } rounded-r-lg rounded-l-none`}
              aria-label="Cambiar a vista de lista"
            >
              <List
                size={15}
                className={`${
                  view === "list" ? "text-white" : "text-gray-700"
                }`}
                aria-hidden
              />
            </Button>
          </div>
        </div>
      </div>
      {view === "grid" ? (
        <ContentGrid contents={contents} />
      ) : (
        <ContentList contents={contents} />
      )}
    </Section>
  );
}

// type CMSOption = "wordpress" | "shopify" | "ghost" | "webflow";

// interface IntegrationFormState {
//   cmsType: CMSOption;
//   config: Record<string, any>;
// }

// export function CMSIntegrationForm({
//   defaultValues,
//   onSubmit,
// }: {
//   defaultValues?: IntegrationFormState;
//   onSubmit: (data: IntegrationFormState) => void;
// }) {
//   const [cmsType, setCmsType] = useState<CMSOption>(
//     defaultValues?.cmsType || "wordpress"
//   );
//   const [config, setConfig] = useState<Record<string, any>>(
//     defaultValues?.config || {}
//   );

//   const handleChange = (key: string, value: string) => {
//     setConfig((prev) => ({ ...prev, [key]: value }));
//   };

//   const handleSubmit = () => {
//     onSubmit({ cmsType, config });
//   };

//   return (
//     <div className="space-y-4">
//       <div>
//         <label className="block font-medium">Tipo de CMS</label>
//         <select
//           value={cmsType}
//           onChange={(e) => setCmsType(e.target.value as CMSOption)}
//           className="p-2 border rounded w-full"
//         >
//           <option value="wordpress">WordPress</option>
//           <option value="shopify">Shopify</option>
//           <option value="ghost">Ghost</option>
//           <option value="webflow">Webflow</option>
//         </select>
//       </div>

//       {cmsType === "wordpress" && (
//         <>
//           <div>
//             <label className="block font-medium">
//               Webhook de publicación (n8n)
//             </label>
//             <input
//               type="text"
//               value={config.workflowUrl || ""}
//               onChange={(e) => handleChange("workflowUrl", e.target.value)}
//               className="p-2 border rounded w-full"
//               placeholder="https://n8n.ejemplo.com/webhook/publicar"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">
//               Webhook de categorías (n8n)
//             </label>
//             <input
//               type="text"
//               value={config.categoryWebhookUrl || ""}
//               onChange={(e) =>
//                 handleChange("categoryWebhookUrl", e.target.value)
//               }
//               className="p-2 border rounded w-full"
//               placeholder="https://n8n.ejemplo.com/webhook/categorias"
//             />
//           </div>

//           <div>
//             <label className="block font-medium">Token de autorización</label>
//             <input
//               type="text"
//               value={config.token || ""}
//               onChange={(e) => handleChange("token", e.target.value)}
//               className="p-2 border rounded w-full"
//               placeholder="Bearer ..."
//             />
//           </div>
//         </>
//       )}

//       <button
//         onClick={handleSubmit}
//         className="bg-blue-600 text-white px-4 py-2 rounded"
//       >
//         Guardar integración
//       </button>
//     </div>
//   );
// }
