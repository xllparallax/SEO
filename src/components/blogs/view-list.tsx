import { Button } from "../ui/button";
import { BarChart, Edit, Trash } from "lucide-react";

// interface Props {
//   //   data?: any;
//   isLoading?: boolean;
// }

function ViewList() {
  return (
    <div className="h-auto w-full p-2 bg-white border-b border-gray-100">
      <div className="flex items-center justify-between w-full p-3">
        <div className="flex flex-col w-full gap-5">
          <div className="flex items-center justify-between">
            <span className="block text-xs text-indigo-600 font-medium px-2 py-0.5 rounded-2xl bg-indigo-50">
              Categoría
            </span>
            <span className="flex items-center justify-center text-xs font-medium text-gray-500 gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              Publicado
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-base/tight font-medium text-gray-800 line-clamp-2">
              10 Tendencias de Diseño Web que Dominarán el Mercado Este Año
            </p>
            <span className="text-xs text-gray-500 line-clamp-2">
              Una guía paso a paso sobre cómo implementar estrategias efectivas
              de email marketing específicamente diseñadas para aumentar las
              conversiones en tiendas online.
            </span>

            <div className="flex w-full flex-wrap items-center justify-start gap-2 mt-2">
              <span className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs rounded">
                SEO
              </span>
              <span className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs rounded">
                Nutrición
              </span>
              <span className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs rounded">
                Tráfico Orgánico
              </span>
              <span className="px-2 py-0.5 bg-gray-50 text-gray-600 text-xs rounded">
                +1
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">5 de abril</span>
            <div className="flex items-center justify-end transition-all gap-1">
              <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50">
                <Edit
                  size={14}
                  className="text-gray-400 group-hover:text-indigo-500"
                />
              </Button>
              <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50">
                <Trash
                  size={14}
                  className="text-gray-400 group-hover:text-red-400"
                />
              </Button>
              <Button className="flex items-center justify-center h-7 w-7 group bg-transparent hover:bg-gray-50">
                <BarChart
                  size={14}
                  className="text-gray-400 group-hover:text-blue-400"
                />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ViewListBlogs() {
  // export function ViewListBlogs({ data, isLoading }: Props) {
  return (
    <div className="flex flex-col w-full gap-2">
      {/* Commented out l oading state for now */}
      {/* {isLoading ? (
        <Skeleton w="100%" h="10rem" />
      ) : (
        data?.map((blog: any) => <ViewList key={blog.id} />)
      )} */}
      <ViewList />
      <ViewList />
      <ViewList />
      <ViewList />
      <ViewList />
      <ViewList />
      <ViewList />
      <ViewList />
      <ViewList />
      <ViewList />
      <ViewList />
    </div>
  );
}
