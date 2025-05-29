import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authenticated/(seo)/content/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <AssetUploadInstructions
      contentType="recipe"
      variant="with-video"
      requirements={[
        { sectionId: "steps", type: "video", count: 1 },
        { sectionId: "headline", type: "image", count: 1 },
        { sectionId: "ingredients", type: "image", count: 3 },
      ]}
    />
  );
}

type AssetRequirement = {
  sectionId: string;
  type: "image" | "video" | "pdf";
  count: number;
};

type Props = {
  contentType: string;
  variant: string;
  requirements: AssetRequirement[];
};

const assetTypeLabels: Record<string, string> = {
  image: "Imágenes",
  video: "Videos",
  pdf: "Documentos PDF",
};

export const AssetUploadInstructions: React.FC<Props> = ({
  contentType,
  variant,
  requirements,
}) => {
  return (
    <div className="p-4 bg-white shadow rounded-xl border border-gray-200">
      <h2 className="text-xl font-semibold mb-4">
        Assets requeridos para:{" "}
        <span className="text-blue-600">
          {contentType} - {variant}
        </span>
      </h2>
      <ul className="space-y-3">
        {requirements.map((req, index) => (
          <li key={index} className="border border-gray-100 rounded-md p-3">
            <p className="font-medium text-gray-700">
              📌 Sección: <span className="text-black">{req.sectionId}</span>
            </p>
            <p className="text-gray-600">
              🗂 Tipo: <strong>{assetTypeLabels[req.type]}</strong>
            </p>
            <p className="text-gray-600">
              📎 Cantidad requerida: <strong>{req.count}</strong>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
};
