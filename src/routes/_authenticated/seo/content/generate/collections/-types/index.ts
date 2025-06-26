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
      category?: string[];
      brand?: string[];
      price_range?: {
        min?: number;
        max?: number;
      };
      collection?: string[];
      seller?: string[];
    };
    fetchedProducts?: any[];
    isLoading?: boolean;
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
