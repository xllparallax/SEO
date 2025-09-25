export interface ProductItem {
  id: string;
  name: string;
  positions: number[];
  filter_by: string;
  product_ids: string[];
}

export function detectAndGroupPatterns(items: ProductItem[]): ProductItem[] {
  if (items.length === 0) return items;

  // Agrupar items por configuración similar
  const groups: { [key: string]: ProductItem[] } = {};
  
  items.forEach(item => {
    // Crear una clave única basada en la configuración (excluyendo posiciones)
    const configKey = `${item.filter_by}-${JSON.stringify(item.product_ids)}`;
    
    if (!groups[configKey]) {
      groups[configKey] = [];
    }
    groups[configKey].push(item);
  });

  // Crear items agrupados
  const groupedItems: ProductItem[] = [];
  
  Object.values(groups).forEach(group => {
    if (group.length === 1) {
      // Si solo hay un item, mantenerlo como está
      groupedItems.push(group[0]);
    } else {
      // Si hay múltiples items con la misma configuración, agruparlos
      const firstItem = group[0];
      const allPositions = group.flatMap(item => item.positions);
      
      groupedItems.push({
        ...firstItem,
        name: `Grupo de ${group.length} productos`,
        positions: allPositions.sort((a, b) => a - b), // Ordenar posiciones
      });
    }
  });

  return groupedItems;
}

export function expandGroupedItems(items: ProductItem[]): ProductItem[] {
  const expandedItems: ProductItem[] = [];
  
  items.forEach(item => {
    if (item.positions.length === 1) {
      // Item individual
      expandedItems.push(item);
    } else {
      // Item agrupado - expandir a items individuales
      item.positions.forEach((position, index) => {
        expandedItems.push({
          ...item,
          id: `${item.id}-${position}`,
          name: `Producto ${position}`,
          positions: [position],
        });
      });
    }
  });

  return expandedItems;
}
