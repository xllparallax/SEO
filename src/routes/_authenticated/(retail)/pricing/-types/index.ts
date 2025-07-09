export type ProductIds = string[];

export type ProductSearch = {
  ids?: ProductIds;
  urls?: ProductIds;
  sale_direct?: boolean;
};

export interface KpiCard {
  title: string;
  value: string | number;
  change: {
    value: string;
    type: "increase" | "decrease" | "neutral";
  };
  icon: string;
}

export interface ProductData {
  id: number;
  nombre: string;
  marca: string;
  currentPrice: number;
  originalPrice: number | null;
  discountPercentage?: string | null;
  cardPrices?: CardPrice[];
  marketplace: string;
  seller: string;
  stock: number;
  imagen: string | null;
  categoria: string;
  fechaExtraccion: string;
  modelo?: string;
  sku?: string;
  caracteristicas?: ProductCharacteristic[];
  productoBaseId?: number;
}

export interface CardPrice {
  price: number;
  cardName: string;
  cardImageUrl?: string;
  savings: number;
}

export interface ChartData {
  fecha: string;
  precio: number;
  marketplace?: string;
}

export interface SellerData {
  id: number;
  nombre: string;
  marketplace: string;
  calificacion: number;
  ventas: number;
  url: string | null;
}

export interface AlertData {
  id: number;
  tipo: string;
  producto: string;
  condicion: string;
  valor: number;
  activa: boolean;
  ultimaNotificacion: string | null;
}

export interface CategoryData {
  id: number;
  nombre: string;
  nivel: number;
  categoriaPadre: number | null;
}

export interface ProductFilterOptions {
  // query: string;
  marketplace?: string[];
  // category?: number[];
  // seller?: number[];
  // minPrice?: number;
  // maxPrice?: number;
  // stock?: boolean;
  // dateTo?: string;
  // dateFrom?: string;
  // characteristics?: Record<string, string[]>;
}

export interface ProductVariant {
  id: number;
  marketplace: string;
  currentPrice: number;
  originalPrice: number | null;
  discountPercentage?: string | null;
  cardPrices?: CardPrice[];
  stock: number;
  url: string;
  imagen: string | null;
  seller: string | null;
}

export interface ProductCharacteristic {
  nombre: string;
  valor: string;
}

export interface ComparisonProduct {
  id: number;
  nombre: string;
  marca: string;
  modelo: string;
  sku: string;
  variantes: ProductVariant[];
  caracteristicas: ProductCharacteristic[];
}

// export interface ProductBase {
//   id: number;
//   nombre: string;
//   marca: string;
//   modelo: string;
//   sku: string;
//   categoria: string;
//   descripcion: string;
//   imagen: string | null;
//   variantes: {
//     id: number;
//     marketplace: string;
//     precio: number;
//     precioAnterior: number | null;
//     stock: number;
//     seller: string | null;
//   }[];
//   caracteristicas: ProductCharacteristic[];
// }

export interface CategoryCharacteristic {
  id: number;
  nombre: string;
  opciones: string[];
  requerido: boolean;
}

export interface ComparisonReport {
  id: string;
  nombre: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  products?: ProductBase[];
  productIds?: number[];
}

export interface Column {
  header: string;
  accessor: string;
  cell?: (value: any, row: any) => React.ReactNode;
  width?: string;
}

export interface Category {
  id: string;
  name: string;
}

export type ProductBase = {
  id: string;
  name: string;
  brand: string;
  model: string;
  sku: string;
  description: string;
  image_url: string;
  category_id: string;
};

export interface ProductOffer {
  id_product: string;
  product_base_id: string;
  marketplace: string;
  seller_id: number;
  price: number;
  previous_price: number;
  currency: string;
  stock_available: number;
  product_url: string;
  image_url: string;
  extraction_date: string;
  active: boolean;
  created_at: string;
  updated_at: string;
}

export type Attribute = {
  id: string;
  name: string;
  type: "string" | "number" | "boolean";
  unit?: string;
  category_id: string;
};

export interface ProductAttribute {
  product_base_id: string;
  attribute_id: string;
  value: string;
}
