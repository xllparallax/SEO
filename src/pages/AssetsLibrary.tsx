import { useState, useEffect, useRef } from "react";
import {
  Folder,
  FolderPlus,
  Upload,
  Image,
  File,
  MoreVertical,
  Edit,
  Trash2,
  Download,
  Search,
  Grid,
  List,
  Plus,
  Eye,
  Copy,
  Move,
  Tag,
  Calendar,
  HardDrive,
  FolderOpen,
} from "lucide-react";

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
  children?: Folder[];
}

interface AssetsLibraryProps {
  onAssetSelect?: (asset: Asset) => void;
  selectionMode?: boolean;
}

export default function AssetsLibrary({
  onAssetSelect,
  selectionMode = false,
}: AssetsLibraryProps) {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentFolder, setCurrentFolder] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [selectedAssets, setSelectedAssets] = useState<string[]>([]);
  const [showCreateFolder, setShowCreateFolder] = useState(false);
  const [newFolderName, setNewFolderName] = useState("");
  const [showUploadModal, setShowUploadModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadAssetsAndFolders();
  }, []);

  const loadAssetsAndFolders = async () => {
    try {
      setLoading(true);

      // Mock data para carpetas
      const mockFolders: Folder[] = [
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
        {
          id: "folder-4",
          name: "Recetas",
          parentId: "folder-1",
          createdAt: "2024-01-15T10:00:00Z",
          assetCount: 15,
        },
        {
          id: "folder-5",
          name: "Electrodomésticos",
          parentId: "folder-1",
          createdAt: "2024-01-15T10:00:00Z",
          assetCount: 30,
        },
      ];

      // Mock data para assets
      const mockAssets: Asset[] = [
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
      ];

      setFolders(mockFolders);
      setAssets(mockAssets);
    } catch (error) {
      console.error("Error loading assets:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getCurrentFolderAssets = () => {
    if (!currentFolder) {
      return assets.filter(
        (asset) => !asset.folderId || asset.folderId === "root"
      );
    }
    return assets.filter((asset) => asset.folderId === currentFolder);
  };

  const getCurrentFolderChildren = () => {
    return folders.filter((folder) => folder.parentId === currentFolder);
  };

  const getCurrentFolderName = () => {
    if (!currentFolder) return "Biblioteca de Assets";
    const folder = folders.find((f) => f.id === currentFolder);
    return folder ? folder.name : "Carpeta";
  };

  const getBreadcrumbs = () => {
    const breadcrumbs = [];
    let current = currentFolder;

    while (current) {
      const folder = folders.find((f) => f.id === current);
      if (folder) {
        breadcrumbs.unshift({ id: folder.id, name: folder.name });
        current = folder.parentId;
      } else {
        break;
      }
    }

    breadcrumbs.unshift({ id: null, name: "Biblioteca" });
    return breadcrumbs;
  };

  const filteredAssets = getCurrentFolderAssets().filter(
    (asset) =>
      asset.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      asset.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  const handleAssetSelect = (asset: Asset) => {
    if (selectionMode && onAssetSelect) {
      onAssetSelect(asset);
    } else {
      // Toggle selection para modo normal
      setSelectedAssets((prev) =>
        prev.includes(asset.id)
          ? prev.filter((id) => id !== asset.id)
          : [...prev, asset.id]
      );
    }
  };

  const handleCreateFolder = async () => {
    if (!newFolderName.trim()) return;

    const newFolder: Folder = {
      id: `folder-${Date.now()}`,
      name: newFolderName.trim(),
      parentId: currentFolder || undefined,
      createdAt: new Date().toISOString(),
      assetCount: 0,
    };

    setFolders((prev) => [...prev, newFolder]);
    setNewFolderName("");
    setShowCreateFolder(false);
  };

  const handleUploadFiles = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = event.target.files;
    if (!files) return;

    const newAssets: Asset[] = Array.from(files).map((file) => ({
      id: `asset-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name: file.name,
      type: file.type.startsWith("image/") ? "image" : "document",
      url: URL.createObjectURL(file),
      size: file.size,
      folderId: currentFolder || "root",
      uploadedAt: new Date().toISOString(),
      tags: [],
    }));

    setAssets((prev) => [...prev, ...newAssets]);
    setShowUploadModal(false);

    // Limpiar input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const getAssetIcon = (asset: Asset) => {
    switch (asset.type) {
      case "image":
        return <Image className="h-6 w-6 text-blue-600" />;
      case "video":
        return <File className="h-6 w-6 text-purple-600" />;
      default:
        return <File className="h-6 w-6 text-gray-600" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando biblioteca de assets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-14">
            <div>
              <h1 className="text-lg font-medium text-gray-900 flex items-center">
                <HardDrive className="h-5 w-5 mr-2 text-blue-600" />
                {selectionMode ? "Seleccionar Asset" : "Biblioteca de Assets"}
              </h1>
              <p className="text-sm text-gray-500">
                {selectionMode
                  ? "Selecciona un asset para usar en tu contenido"
                  : "Organiza y gestiona todos tus assets multimedia"}
              </p>
            </div>

            {!selectionMode && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowCreateFolder(true)}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
                >
                  <FolderPlus className="h-3 w-3" />
                  Nueva Carpeta
                </button>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Upload className="h-3 w-3" />
                  Subir Assets
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <nav className="flex items-center space-x-2 text-sm">
          {getBreadcrumbs().map((crumb, index) => (
            <div key={crumb.id} className="flex items-center">
              {index > 0 && <span className="text-gray-400 mx-2">/</span>}
              <button
                onClick={() => setCurrentFolder(crumb.id)}
                className={`${
                  index === getBreadcrumbs().length - 1
                    ? "text-gray-900 font-medium"
                    : "text-gray-600 hover:text-gray-900"
                } flex items-center gap-1`}
              >
                {index === 0 ? (
                  <HardDrive className="h-4 w-4" />
                ) : (
                  <Folder className="h-4 w-4" />
                )}
                {crumb.name}
              </button>
            </div>
          ))}
        </nav>
      </div>

      {/* Contenido Principal */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Assets</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {assets.length}
                </p>
              </div>
              <HardDrive className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Imágenes</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {assets.filter((a) => a.type === "image").length}
                </p>
              </div>
              <Image className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Carpetas</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {folders.length}
                </p>
              </div>
              <Folder className="h-8 w-8 text-purple-600" />
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Espacio Usado</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {formatFileSize(
                    assets.reduce((sum, asset) => sum + asset.size, 0)
                  )}
                </p>
              </div>
              <Tag className="h-8 w-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* Filtros y Controles */}
        <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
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

        {/* Carpetas */}
        {getCurrentFolderChildren().length > 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <FolderOpen className="h-5 w-5 mr-2 text-blue-600" />
              Carpetas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {getCurrentFolderChildren().map((folder) => (
                <button
                  key={folder.id}
                  onClick={() => setCurrentFolder(folder.id)}
                  className="flex items-center p-4 border border-gray-200 rounded-lg hover:border-gray-300 hover:bg-gray-50 transition-colors text-left"
                >
                  <Folder className="h-8 w-8 text-blue-600 mr-3" />
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {folder.name}
                    </div>
                    <div className="text-xs text-gray-500">
                      {folder.assetCount} assets
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Assets */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h2 className="text-lg font-semibold text-gray-900 flex items-center">
              <Image className="h-5 w-5 mr-2 text-blue-600" />
              Assets ({filteredAssets.length})
            </h2>
          </div>

          <div className="p-6">
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6 gap-4">
                {filteredAssets.map((asset) => (
                  <div
                    key={asset.id}
                    className={`border rounded-lg overflow-hidden cursor-pointer transition-all ${
                      selectedAssets.includes(asset.id)
                        ? "border-blue-500 ring-2 ring-blue-200"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                    onClick={() => handleAssetSelect(asset)}
                  >
                    <div className="aspect-square bg-gray-100 flex items-center justify-center">
                      {asset.type === "image" ? (
                        <img
                          src={asset.url}
                          alt={asset.alt || asset.name}
                          className="w-full h-full object-cover"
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
                    className={`flex items-center p-3 border rounded-lg cursor-pointer transition-all ${
                      selectedAssets.includes(asset.id)
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                    onClick={() => handleAssetSelect(asset)}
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
                  No hay assets en esta carpeta
                </h3>
                <p className="text-gray-600 mb-4">
                  {searchTerm
                    ? "No se encontraron assets que coincidan con tu búsqueda"
                    : "Sube tus primeros assets para comenzar"}
                </p>
                {!searchTerm && !selectionMode && (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                  >
                    Subir Assets
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal Crear Carpeta */}
      {showCreateFolder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Crear Nueva Carpeta
            </h3>
            <input
              type="text"
              placeholder="Nombre de la carpeta"
              value={newFolderName}
              onChange={(e) => setNewFolderName(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-4"
              onKeyPress={(e) => e.key === "Enter" && handleCreateFolder()}
            />
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => {
                  setShowCreateFolder(false);
                  setNewFolderName("");
                }}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleCreateFolder}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Crear
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Input oculto para subir archivos */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/*,video/*,.pdf,.doc,.docx"
        onChange={handleUploadFiles}
        className="hidden"
      />
    </div>
  );
}
