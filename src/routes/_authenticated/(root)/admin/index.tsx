// import { createFileRoute, redirect } from "@tanstack/react-router";
import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/(root)/admin/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div
      className="w-full h-full overflow-y-auto"
      style={{ scrollbarWidth: "none" }}
    >
      <div className="h-full w-full flex flex-col gap-8 items-start justify-start p-10">
        <div className="flex flex-col items-start justify-between space-y-2 md:flex-row md:items-center md:space-y-0">
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-bold tracking-tight text-gray-700">
              Panel de Administración
            </h1>
            <p className="text-xs text-neutral-500">
              Bienvenido al panel de administración. Aquí puedes gestionar
              usuarios, organizaciones y realizar un seguimiento de las métricas
              clave de tu sistema.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
