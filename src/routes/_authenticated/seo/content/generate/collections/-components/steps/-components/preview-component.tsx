import { ShoppingBag } from "lucide-react";

export function PreviewComponent({
  title,
  description,
  typeFilter,
  products,
}: {
  title?: string;
  description?: string;
  typeFilter?: "a";
  products?: "a";
}) {
  return (
    <div className="flex flex-col w-full h-auto rounded-xl overflow-hidden">
      <div className="flex items-center justify-between w-full h-10 px-6 bg-indigo-500">
        <div className="flex-1">
          <p className="text-sm font-bold text-white">LOGO</p>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="w-[80%] h-5 bg-gray-100 rounded-2xl"></div>
        </div>
        <div className="flex-1 flex gap-4 items-center justify-end">
          <span className="text-xs font-bold text-white">Iniciar sesión</span>
          <ShoppingBag size={15} className="text-white" />
        </div>
      </div>
      <div className="flex flex-col items-center justify-center gap-3 py-6 px-4 w-full h-auto bg-gray-100">
        <p className="uppercase font-bold text-lg">Titulo de la Colección</p>
        <span className="text-xs text-gray-600">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis
          fuga perferendis iure laudantium obcaecati modi nihil, officia facere!
          Sequi illo aperiam dolores consequuntur et aspernatur alias vitae
          assumenda atque odit.
        </span>
      </div>
      <div className="flex flex-col gap-2 bg-gray-100 px-4">
        <p className="text-xs">
          Mostrando <strong># de productos</strong>
        </p>
        <div className="grid grid"></div>
      </div>
    </div>
  );
}
