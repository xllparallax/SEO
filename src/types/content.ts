import { z } from "zod";

// Esquema para datos resueltos de una página - basado en el schema de la DB
export const ResolvedContentSchema = z.object({
  pageId: z.string(),
  pageType: z.enum([
    "product",
    "post",
    "home_post",
    "post_category",
    "business_category",
  ]),
  templateId: z.string().optional(),
  keywordId: z.string().optional(),
  organizationId: z.string().optional(),
  resolvedData: z.record(z.string(), z.any()), // Variables resueltas con datos reales
  metadata: z
    .object({
      id: z.string(),
      name: z.string(),
      title: z.string().optional(),
      slug: z.string().optional(),
      description: z.string().optional(),
      metaDescription: z.string().optional(),
      content: z.any().optional(), // jsonb content
      pageTopology: z.enum([
        "product",
        "post",
        "home_post",
        "post_category",
        "business_category",
      ]),
      parentId: z.string().optional(),
      categoryId: z.string().optional(), // Para posts
      path: z.string().optional(), // Para business categories
      level: z.number().optional(), // Para business categories
      status: z
        .enum(["draft", "generating", "generated", "failed", "cancelled"])
        .optional(),
      views: z.number().optional(),
      clicks: z.number().optional(),
      createdAt: z.string().optional(),
      updatedAt: z.string().optional(),
    })
    .optional(),
});

// Esquema para variables de template
export const TemplateVariableSchema = z.object({
  name: z.string(),
  type: z.enum(["text", "image", "number", "boolean", "array"]),
  required: z.boolean().default(false),
  defaultValue: z.any().optional(),
  description: z.string().optional(),
});

export type ResolvedContent = z.infer<typeof ResolvedContentSchema>;
export type TemplateVariable = z.infer<typeof TemplateVariableSchema>;

// Tipos basados en el schema de la DB
export interface Keyword {
  id: string;
  keywordText: string;
  searchVolume?: number;
  competition?: string;
  difficultyScore?: number;
  ctr?: number;
  cpc?: number;
  searchIntent?: "informational" | "transactional" | "navigational";
  seasonality?: string;
  isTrending?: boolean;
  trendingScore?: number;
  organizationId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface Cluster {
  id: string;
  name: string;
  description?: string;
  pillarContentId?: string;
  primaryKeywordId?: string;
  organizationId: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PostEntity {
  id: string;
  name: string;
  content?: any;
  title?: string;
  slug?: string;
  metaDescription?: string;
  metadata?: any;
  status?: "draft" | "generating" | "generated" | "failed" | "cancelled";
  pageTopology: "post";
  organizationId?: string;
  userId?: string;
  views?: number;
  clicks?: number;
  keywordId?: string;
  templateId?: string;
  categoryId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface HomePostEntity {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  content?: any;
  title?: string;
  metaDescription?: string;
  pageTopology: "home_post";
  keywordId?: string;
  templateId?: string;
  organizationId?: string;
  createdAt?: string;
}

export interface PostCategoryEntity {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  content?: any;
  title?: string;
  metaDescription?: string;
  pageTopology: "post_category";
  organizationId?: string;
  keywordId?: string;
  parentId?: string;
  templateId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface BusinessCategoryEntity {
  id: string;
  title?: string;
  slug?: string;
  name: string;
  description?: string;
  metaDescription?: string;
  content?: any;
  pageTopology: "business_category";
  path?: string;
  level?: number;
  keywordId?: string;
  parentId?: string;
  templateId?: string;
  organizationId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductEntity {
  id: string;
  name: string;
  slug?: string;
  description?: string;
  metaDescription?: string;
  content?: any;
  pageTopology: "product";
  organizationId?: string;
  keywordId?: string;
  templateId?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Props para el ContentEditor
export interface ContentEditorProps {
  pageId: string;
  pageType:
    | "product"
    | "post"
    | "home_post"
    | "post_category"
    | "business_category";
  templateId: string;
  templateStructure: any; // Estructura de la plantilla
  initialContent?: ResolvedContent;
  onSave: (content: ResolvedContent) => void;
  onCancel: () => void;
}
