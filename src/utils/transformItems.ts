export interface TempItem {
  position: number;
  filter_by: string;
  product_id: string; // Cambio: ahora es string único
}

export interface FinalItem {
  positions: number[];
  filter_by: string;
  product_id: string; // Cambio: ahora es string único
}

export function transformTempToFinal(tempItems: TempItem[]): FinalItem[] {
  if (tempItems.length === 0) return [];

  // Agrupar items por configuración similar
  const groups: { [key: string]: TempItem[] } = {};
  
  tempItems.forEach(item => {
    // Crear una clave única basada en la configuración (excluyendo posición)
    const configKey = `${item.filter_by}-${item.product_id}`;
    
    if (!groups[configKey]) {
      groups[configKey] = [];
    }
    groups[configKey].push(item);
  });

  // Crear items finales agrupados
  const finalItems: FinalItem[] = [];
  
  Object.values(groups).forEach(group => {
    const firstItem = group[0];
    const positions = group.map(item => item.position).sort((a, b) => a - b);
    
    finalItems.push({
      positions: positions,
      filter_by: firstItem.filter_by,
      product_id: firstItem.product_id, // Cambio: ahora es string único
    });
  });

  return finalItems;
}

export function transformFinalToTemp(finalItems: FinalItem[]): TempItem[] {
  const tempItems: TempItem[] = [];
  
  finalItems.forEach(item => {
    item.positions.forEach(position => {
      tempItems.push({
        position: position,
        filter_by: item.filter_by,
        product_id: item.product_id, // Cambio: ahora es string único
      });
    });
  });

  // Ordenar por posición
  return tempItems.sort((a, b) => a.position - b.position);
}
