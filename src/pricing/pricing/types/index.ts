interface attributes {
  name: string;
  value: string;
  unit: string;
}

export interface ProductsPricingType {
  attributes: attributes[];
  brand: string;
  category: {
    id: string;
    name: string;
  };
  category_id: string;
  description: string;
  id: string;
  image_url: string;
  marketplace_count: number;
  marketplaces: string[];
  model: string;
  name: string;
  precio_minimo: number;
  sku: string;
}
