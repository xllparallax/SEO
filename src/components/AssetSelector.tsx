import { useState } from "react";
import { X, Search, Image, Folder, Grid, List } from "lucide-react";

interface Asset {
  id: string;
  name: string;
  type: "image" | "document" | "video";
  url: string;
  size: number;
  folderId: string;
  uploadedAt: string;
  tags: string[];
  alt?: string;
  width?: number;
  height?: number;
}

interface Folder {
  id: string;
  name: string;
  parentId?: string;
  createdAt: string;
  assetCount: number;
}

interface AssetSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (asset: Asset) => void;
  assetType?: "image" | "all";
  title?: string;
}

export default function AssetSelector({
  isOpen,
  onClose,
  onSelect,
  assetType = "all",
  title = "Seleccionar Asset",
}: AssetSelectorProps) {
  const [assets] = useState<Asset[]>([
    {
      id: "asset-1",
      name: "licuadora-vitamix.jpg",
      type: "image",
      url: "/api/placeholder/400/300",
      size: 245760,
      folderId: "folder-5",
      uploadedAt: "2024-01-15T10:00:00Z",
      tags: ["electrodomésticos", "licuadora", "vitamix"],
      alt: "Licuadora Vitamix profesional",
      width: 800,
      height: 600,
    },
    {
      id: "asset-2",
      name: "receta-smoothie-verde.jpg",
      type: "image",
      url: "/api/placeholder/400/300",
      size: 189440,
      folderId: "folder-4",
      uploadedAt: "2024-01-15T10:00:00Z",
      tags: ["recetas", "smoothie", "saludable"],
      alt: "Smoothie verde saludable",
      width: 600,
      height: 800,
    },
    {
      id: "asset-3",
      name: "banner-fitness.jpg",
      type: "image",
      url: "/api/placeholder/800/400",
      size: 456789,
      folderId: "folder-2",
      uploadedAt: "2024-01-15T10:00:00Z",
      tags: ["banner", "fitness", "ejercicio"],
      alt: "Banner de fitness y ejercicio",
      width: 1200,
      height: 600,
    },
    {
      id: "asset-4",
      name: "logo-empresa.svg",
      type: "image",
      url: "/api/placeholder/200/200",
      size: 15234,
      folderId: "folder-3",
      uploadedAt: "2024-01-15T10:00:00Z",
      tags: ["logo", "empresa", "marca"],
      alt: "Logo de la empresa",
      width: 200,
      height: 200,
    },
    {
      id: "asset-5",
      name: "smartphone-2024.jpg",
      type: "image",
      url: "/api/placeholder/400/300",
      size: 298765,
      folderId: "folder-5",
      uploadedAt: "2024-01-15T10:00:00Z",
      tags: ["smartphone", "tecnología", "2024"],
      alt: "Smartphone modelo 2024",
      width: 600,
      height: 450,
    },
  ]);

  const [folders] = useState<Folder[]>([
    {
      id: "folder-1",
      name: "Imágenes de Productos",
      createdAt: "2024-01-15T10:00:00Z",
      assetCount: 45,
    },
    {
      id: "folder-2",
      name: "Banners y Hero",
      createdAt: "2024-01-15T10:00:00Z",
      assetCount: 12,
    },
    {
      id: "folder-3",
      name: "Iconos y Logos",
      createdAt: "2024-01-15T10:00:00Z",
      assetCount: 23,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredAssets = assets.filter((asset) => {
    const matchesType = assetType === "all" || asset.type === assetType;
    const matchesSearch =
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      );
    const matchesFolder = currentFolder
      ? asset.folderId === currentFolder
      : true;

    return matchesType && matchesSearch && matchesFolder;
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getAssetIcon = (asset: Asset) => {
    switch (asset.type) {
      case "image":
        return <Image className="h-6 w-6 text-blue-600" />;
      case "video":
        return <Image className="h-6 w-6 text-purple-600" />;
      default:
        return <Image className="h-6 w-6 text-gray-600" />;
    }
  };

  const getCurrentFolderName = () => {
    if (!currentFolder) return "Todos los Assets";
    const folder = folders.find((f) => f.id === currentFolder);
    return folder ? folder.name : "Carpeta";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg max-w-6xl w-full mx-4 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 rounded-t-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                <Image className="h-5 w-5 mr-2 text-blue-600" />
                {title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Carpeta: {getCurrentFolderName()}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Filtros */}
        <div className="px-6 py-4 bg-white border-b border-gray-200">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar assets..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={currentFolder || ""}
                onChange={(e) => setCurrentFolder(e.target.value || null)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Todas las carpetas</option>
                {folders.map((folder) => (
                  <option key={folder.id} value={folder.id}>
                    {folder.name} ({folder.assetCount})
                  </option>
                ))}
              </select>

              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === "grid"
                    ? "bg-blue-100 text-blue-600"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === "list"
                    ? "bg-blue-100 text-blue-600"
                    : "text-gray-400 hover:text-gray-600"
                }`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Assets */}
        <div className="flex-1 overflow-y-auto p-6">
          {viewMode === "grid" ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
              {filteredAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="border rounded-lg overflow-hidden cursor-pointer transition-all hover:border-blue-300 hover:shadow-md group"
                  onClick={() => {
                    onSelect(asset);
                    onClose();
                  }}
                >
                  <div className="aspect-square bg-gray-100 flex items-center justify-center">
                    {asset.type === "image" ? (
                      <img
                        src={asset.url}
                        alt={asset.alt || asset.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    ) : (
                      <div className="text-center">
                        {getAssetIcon(asset)}
                        <p className="text-xs text-gray-500 mt-1">
                          {asset.type}
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="p-3">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {asset.name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {formatFileSize(asset.size)}
                    </p>
                    {asset.width && asset.height && (
                      <p className="text-xs text-gray-500">
                        {asset.width} × {asset.height}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {filteredAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="flex items-center p-3 border rounded-lg cursor-pointer transition-all hover:border-blue-300 hover:bg-blue-50"
                  onClick={() => {
                    onSelect(asset);
                    onClose();
                  }}
                >
                  <div className="flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mr-3">
                    {asset.type === "image" ? (
                      <img
                        src={asset.url}
                        alt={asset.alt || asset.name}
                        className="w-full h-full object-cover rounded-lg"
                      />
                    ) : (
                      getAssetIcon(asset)
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {asset.name}
                    </p>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>{formatFileSize(asset.size)}</span>
                      {asset.width && asset.height && (
                        <span>
                          {asset.width} × {asset.height}
                        </span>
                      )}
                      <span>
                        {new Date(asset.uploadedAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {asset.tags.length > 0 && (
                      <div className="flex space-x-1">
                        {asset.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-700"
                          >
                            {tag}
                          </span>
                        ))}
                        {asset.tags.length > 2 && (
                          <span className="text-xs text-gray-500">
                            +{asset.tags.length - 2}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredAssets.length === 0 && (
            <div className="text-center py-12">
              <Image className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No se encontraron assets
              </h3>
              <p className="text-gray-600">
                {searchTerm
                  ? "No hay assets que coincidan con tu búsqueda"
                  : "No hay assets en esta carpeta"}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {filteredAssets.length} asset(s) encontrado(s)
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors"
            >
              Cerrar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
