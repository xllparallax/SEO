import { ProductCharacteristic } from "../../../components/pricing/types";

export interface ProductData {
  id: number;
  nombre: string;
  marca: string;
  precio: number;
  precioAnterior: number | null;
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
