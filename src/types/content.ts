export interface PageTopology {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  templateId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContentType {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  templateId: string;
  metadataSchema: Record<string, any>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContentItem {
  id: string;
  title: string;
  slug: string;
  description: string;
  contentTypeId: string;
  templateId: string;
  status: "draft" | "published" | "archived";
  metadata: Record<string, any>;
  assets: Asset[];
  createdAt: string;
  updatedAt: string;
  author: string;
  category: string;
  tags: string[];
}

export interface Asset {
  id: string;
  name: string;
  type: "image" | "video" | "document" | "audio";
  url: string;
  size: number;
  mimeType: string;
  alt?: string;
  description?: string;
  createdAt: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  sections: TemplateSection[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateSection {
  id: string;
  name: string;
  type: string;
  description: string;
  components: TemplateComponent[];
  order: number;
}

export interface TemplateComponent {
  id: string;
  type: string;
  name: string;
  props: Record<string, any>;
  order: number;
}

// Nuevas interfaces para segmentación de topologías
export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  contentTypeId: string;
  parentId?: string;
  icon: string;
  color: string;
  isActive: boolean;
  itemCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  price: number;
  currency: string;
  sku: string;
  stock: number;
  brand: string;
  images: string[];
  metadata: Record<string, any>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ContentCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  contentTypeId: string;
  parentId?: string;
  icon: string;
  color: string;
  isActive: boolean;
  contentCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface TopologySegment {
  id: string;
  name: string;
  type: "category" | "product" | "content" | "content-category";
  description: string;
  icon: string;
  color: string;
  templateId: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
