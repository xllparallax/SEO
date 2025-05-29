export interface SiteProfile {
  id: string;
  type: string;
  language: string;
  name: string;
}

export interface SiteIntegration {
  id: string;
  cms: string;
  config: Record<string, any>;
}

export interface ContentData {
  id?: string;
  title?: string;
  type?: string;
  status?: "draft" | "published" | "scheduled";
  language?: string;
  structureKey?: string;
  content?: Record<string, any>;
  category?: string;
  siteId?: string;
  authorId?: string;

  tempKeyword?: string;
  aiIntentData?: {
    intent: string;
  };
  selectedStructure?: {
    key: string;
    definition: Record<string, any>;
  };
  generatedContentDraft?: Record<string, any>;
  uploadedAssets?: ContentAsset[];
  schedule?: {
    datetime: string;
    isRecurring: boolean;
    cronExpression?: string;
  };
  customStructure?: Record<string, any>;
}

export interface ContentAsset {
  id?: string;
  contentId?: string;
  sectionId: string;
  url: string;
  type: "image" | "video";
  alt?: string;
  position?: number;
}

export interface AssetRequirement {
  sectionId: string;
  assetType: "image" | "video";
  count: number;
  required: boolean;
}

export interface ContentStructure {
  id: string;
  key: string;
  name: string;
  description: string;
  contentType: string;
  definition: Record<string, any>;
}

export interface SEOSuggestion {
  type: "keyword" | "wordCount" | "heading" | "links" | "readability";
  message: string;
  status: "success" | "warning" | "error";
}
