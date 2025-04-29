import { createFileRoute, useParams } from "@tanstack/react-router";

export const Route = createFileRoute(
  "/_authenticated/(root)/super-admin/organizations/$id"
)({
  beforeLoad: ({ params }) => {
    console.log("ROUTE PARAMS DETECTED:", params);
    console.log(`⭐️ Loading organization detail route with ID: ${params.id}`);
  },
  component: RouteComponent,
});

function RouteComponent() {
  const { id } = useParams({
    from: "/_authenticated/(root)/super-admin/organizations/$id",
  });

  console.log("Component rendered with ID:", id);

  return (
    <div
      style={{
        padding: "20px",
        background: "red",
        color: "white",
        fontSize: "24px",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ fontSize: "32px", marginBottom: "20px" }}>
        ⚠️ DETALLE DE ORGANIZACIÓN ⚠️
      </h1>
      <p>ID de organización: {id}</p>
      <p>Esta es la vista de DETALLE, no la lista general.</p>
    </div>
  );
}
