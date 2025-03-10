import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute(
  "/_seo/(collections)/seo/collections/program"
)({
  component: RouteComponent,
});

function RouteComponent() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="flex items-center mb-6 px-6 pt-4">
        <button
          className="mr-4 p-2 rounded-full hover:bg-gray-100 cursor-pointer"
          onClick={() => {
            navigate({ to: "/seo/collections" });
          }}
        >
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">
          Programar Colecciones
        </h1>
      </div>
    </div>
  );
}
