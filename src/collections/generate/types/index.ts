export interface CollectionProps {
  name: string;
  searchQuery: string;
  keywords: string[];
  metaKeywords: string[];
  referenceText: string;
  url: string;
  bannerDesktop: File | null;
  bannerMobile: File | null;
  selectedProducts: string[];
  links: string[];
  hyperLinks: string[];
  category1: string;
  category2: string;
  category3: string;
}

export interface GeneratedCollection {
  snippetTitle: string;
  snippetDescription: string;
  voiceSearch: string;
  metaTitle: string;
  metaDescription: string;
}

export interface ContentType {
  id: string;
  name: string;
  social: string;
  description: string;
}

export interface MutationStatus {
  isPending: boolean;
  isError: boolean;
  isSuccess: boolean;
}

export interface Product {
  productId: string;
  name: string;
  imageURL?: string;
  price: number;
  stock: number;
}

export interface AddProductsVtexProps {
  open: boolean;
  onClose: () => void;
  collection: CollectionProps;
  handleToggleSelect: (product: Product) => void;
}
