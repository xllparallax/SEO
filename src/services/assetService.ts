import { v4 as uuidv4 } from "uuid";

const API_BASE_URL = "http://localhost:3000";

export interface AssetMetadata {
  type: string;
  size: number;
  width?: number;
  height?: number;
  device?: string;
  alt?: string;
  hyperLink?: string;
}

// Nueva interfaz para metadatos de upload
export interface AssetUploadMetadata {
  type: string;
  size: number;
  width?: number;
  height?: number;
  device: "desktop" | "mobile" | "tablet";
  alt: string;
  hyperLink?: string;
}

export interface Asset {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
  createdAt: string;
  updatedAt: string;
  folderId?: string;
  metadata: AssetMetadata;
}

export interface Folder {
  id: string;
  name: string;
  parentId: string | null;
  createdAt: string;
  assetCount: number;
}

export interface FoldersResponse {
  folders: Folder[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export interface AssetsResponse {
  data: Asset[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}

export class AssetService {
  static async getFolders(): Promise<FoldersResponse> {
    const response = await fetch(`${API_BASE_URL}/assets/folders`);
    if (!response.ok) {
      throw new Error("Error al cargar las carpetas");
    }
    return response.json();
  }

  static async getAssets(
    page = 1,
    pageSize = 20,
    folderId?: string
  ): Promise<AssetsResponse> {
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: pageSize.toString(),
      ...(folderId && { folderId }),
    });

    const response = await fetch(`${API_BASE_URL}/assets?${params}`);
    if (!response.ok) {
      throw new Error("Error al cargar los assets");
    }
    return response.json();
  }

  static async uploadAssets(
    files: File[],
    folderId?: string,
    metadata?: AssetUploadMetadata[]
  ): Promise<Asset[]> {
    const formData = new FormData();

    files.forEach((file) => {
      formData.append("files", file);
    });

    if (metadata && metadata.length > 0) {
      metadata.forEach((meta) => {
        formData.append("metadata", JSON.stringify(meta));
      });
    }

    if (folderId) {
      formData.append("folderId", folderId);
    }

    try {
      const response = await fetch(`${API_BASE_URL}/assets`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Error al subir los archivos");
      }

      // Devolver los assets de la respuesta del servidor
      return result.assets || [];
    } catch (error) {
      console.error("Error uploading assets:", error);
      throw error;
    }
  }

  static async deleteAsset(assetId: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/assets/${assetId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Error al eliminar el asset");
    }
  }

  static async createFolder(name: string, parentId?: string): Promise<Folder> {
    const response = await fetch(`${API_BASE_URL}/assets/folders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        id: uuidv4(),
        name,
        parentId: parentId || null,
      }),
    });

    if (!response.ok) {
      throw new Error("Error al crear la carpeta");
    }

    return response.json();
  }

  static async updateFolder(folderId: string, name: string): Promise<Folder> {
    const response = await fetch(`${API_BASE_URL}/assets/folders/${folderId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name }),
    });

    if (!response.ok) {
      throw new Error("Error al actualizar la carpeta");
    }

    return response.json();
  }

  static async deleteFolder(folderId: string): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/assets/folders/${folderId}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Error al eliminar la carpeta");
    }
  }
}
