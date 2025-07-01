/* eslint-disable @typescript-eslint/no-explicit-any */
export type GenerationStep = "information" | "products" | "banner" | "preview";

export interface GenerationData {
  information: {
    title: string;
    url: string;
    searchQuery: string;
    textReference?: string;
    keywords_content?: string[];
    keywords_meta_content?: string[];
    tree_categories: number[];
    links: string[];
    hyperlinks: string[];
    isUrlManuallyEdited?: boolean;
  };
  products: {
    selectedProducts: string[];
    productFilters: "none" | "dynamic" | "manually";
    filterDynamic?: {
      name?: string;
      category?: string[];
      brand?: string[];
      price_range?: {
        min?: number;
        max?: number;
      };
      collection?: string[];
      seller?: string[];
    };
    filters?: {
      type: "name" | "productId" | "sku" | "productClusterIds";
      value?: string;
      seller?: [];
      brand?: [];
      category?: [];
      price_range?: { min: 0; max: 0 };
    };
    fetchedProducts?: any[];
    isLoading?: boolean;
    totalCount?: number;
  };
  banner: {
    desktop: string;
    mobile: string;
  };
  preview: {
    generatedContent: string;
    metadata: Record<string, any>;
  };
}

export interface Generation {
  id: string;
  name: string;
  currentStep: GenerationStep;
  data: Partial<GenerationData>;
  createdAt: Date;
  updatedAt: Date;
}
