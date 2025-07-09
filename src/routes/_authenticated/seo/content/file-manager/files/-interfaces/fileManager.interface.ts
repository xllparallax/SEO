export interface IFolder {
  id: string;
  name: string;
  fileCount: number;
  totalSize: number;
  createdAt: Date;
}

export interface IFile {
  id: string;
  name: string;
  type: "image" | "video";
  size: number;
  url: string;
  thumbnail?: string;
  folder: string;
  createdAt: Date;
  seo: {
    title: string;
    alt: string;
    description: string;
    keywords: string[];
  };
}

export type ViewMode = "folders" | "files";
export type FilterType = "all" | "images" | "videos";
