import { Tab } from "../../../components/ui/tab";
import { Card } from "../../../components/collections";
import { Button } from "../../../components/ui/button";
import { useState } from "react";
import { CardContent } from "../../../components/ui/card";
import { CollectionProps } from "../types";
import { Eye, Monitor, Smartphone, Upload, X } from "lucide-react";
// import { InputText } from "../../../components/ui/input";

interface BannerProps {
  description: string;
  recommendedSize: string;
  onImageSelect: (file: File | null) => void;
  previewUrl: string | null;
}

interface BannersCollectionFormProps {
  setCollection: React.Dispatch<React.SetStateAction<CollectionProps>>;
}

const BannerUploader = ({
  description,
  recommendedSize,
  onImageSelect,
  previewUrl,
}: BannerProps) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <p className="text-xs text-muted-foreground">{description}</p>
        <p className="text-xs font-bold text-muted-foreground text-gray-700">
          Tamaño recomendado: {recommendedSize}
        </p>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:bg-muted/50 transition-colors">
        {previewUrl ? (
          <div className="relative">
            <img
              src={previewUrl || "/placeholder.svg"}
              alt="Banner preview"
              width={500}
              height={200}
              className="w-full h-auto rounded-md object-cover"
            />
            <div className="absolute top-2 right-2 flex gap-2">
              <Button
                variant="secondary"
                className="flex items-center justify-center h-8 w-8 rounded-full bg-background/90 backdrop-blur-sm"
                onClick={() => window.open(previewUrl, "_blank")}
              >
                <Eye size={17} className="text-indigo-600" />
              </Button>
              <Button
                variant="secondary"
                className="flex items-center justify-center h-8 w-8 rounded-full bg-red-500 backdrop-blur-sm"
                onClick={() => onImageSelect(null)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center gap-2 cursor-pointer py-8 rounded-md hover:bg-gray-50 transition-colors">
            <div className="rounded-full bg-primary/10 p-3">
              <Upload size={25} className="text-indigo-500" />
            </div>
            <p className="text-sm text-gray-700 font-medium">
              Haz clic para subir una imagen
            </p>
            <p className="text-xs text-muted-foreground">
              PNG, JPG o WEBP (máx. 3MB)
            </p>
            <input
              type="file"
              className="hidden"
              accept="image/png, image/jpeg, image/webp"
              onChange={(e) => {
                const file = e.target.files?.[0] || null;
                if (file && file.size > 5 * 1024 * 1024) {
                  alert(
                    "El archivo es demasiado grande. El tamaño máximo es 5MB."
                  );
                  return;
                }
                onImageSelect(file);
              }}
            />
          </label>
        )}
      </div>
    </div>
  );
};

export function BannersCollectionForm({
  setCollection,
}: BannersCollectionFormProps): JSX.Element {
  const [activeTab, setActiveTab] = useState<"desktop" | "mobile">("desktop");

  const [previewDesktop, setPreviewDesktop] = useState<string | null>(null);
  const [previewMobile, setPreviewMobile] = useState<string | null>(null);

  const handleBannerSelect = (
    type: "desktop" | "mobile",
    file: File | null
  ) => {
    if (file) {
      const url = URL.createObjectURL(file);

      if (type === "desktop") {
        setPreviewDesktop(url);
        setCollection((prev) => ({ ...prev, bannerDesktop: file }));
      } else {
        setPreviewMobile(url);
        setCollection((prev) => ({ ...prev, bannerMobile: file }));
      }
    } else {
      if (type === "desktop") {
        if (previewDesktop) URL.revokeObjectURL(previewDesktop);
        setPreviewDesktop(null);
        setCollection((prev) => ({ ...prev, bannerDesktop: null }));
      } else {
        if (previewMobile) URL.revokeObjectURL(previewMobile);
        setPreviewMobile(null);
        setCollection((prev) => ({ ...prev, bannerMobile: null }));
      }
    }
  };

  return (
    <Card padding="none" className="w-full">
      <CardContent>
        <div className="space-y-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-md font-semibold text-gray-700 flex items-center">
              Banners de Colección
            </h2>
            <p className="text-xs text-gray-600">
              Personaliza la apariencia de tu colección con banners para
              diferentes dispositivos.
            </p>
          </div>

          <div className="w-full">
            <div className="flex">
              <Tab
                active={activeTab === "desktop"}
                variant="bordered"
                onClick={() => setActiveTab("desktop")}
              >
                <div className="flex items-center justify-center gap-2">
                  <Monitor size={16} />
                  Desktop
                </div>
              </Tab>
              <Tab
                active={activeTab === "mobile"}
                variant="bordered"
                onClick={() => setActiveTab("mobile")}
              >
                <div className="flex items-center justify-center gap-2">
                  <Smartphone size={16} />
                  Mobile
                </div>
              </Tab>
            </div>

            <div className="pt-6">
              {activeTab === "desktop" && (
                <BannerUploader
                  description="Este banner se mostrará en la parte superior de la colección en dispositivos de escritorio."
                  recommendedSize="1920 x 400 px"
                  onImageSelect={(file) => handleBannerSelect("desktop", file)}
                  previewUrl={previewDesktop}
                />
              )}

              {activeTab === "mobile" && (
                <BannerUploader
                  description="Este banner se mostrará en la parte superior de la colección en dispositivos móviles."
                  recommendedSize="768 x 400 px"
                  onImageSelect={(file) => handleBannerSelect("mobile", file)}
                  previewUrl={previewMobile}
                />
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
