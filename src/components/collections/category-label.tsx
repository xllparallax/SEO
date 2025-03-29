import { ChevronRight } from "lucide-react";

interface Subcategory {
  id: string;
  name: string;
  subcategories?: Subcategory[];
}

interface Category {
  id: string;
  name: string;
  subcategories?: Subcategory[];
}

interface CategoryLabelProps {
  categories: Category[];
}

export function CategoryLabel({ categories }: CategoryLabelProps) {
  const getCategoryPath = (cats: Category[]): string[] => {
    const path: string[] = [];
    let currentCategories = cats;

    while (currentCategories?.length > 0) {
      const current = currentCategories[0];
      path.push(current.name);
      currentCategories = current.subcategories ?? [];
    }

    return path;
  };

  const categoryPath = getCategoryPath(categories);

  return (
    <div className="flex items-center">
      {categoryPath.map((category, idx) => (
        <div key={`${category}-${idx}`} className="flex items-center">
          {idx > 0 && <ChevronRight size={12} className="mx-1 text-gray-400" />}
          <div
            className={` text-xs ${
              idx === categoryPath.length - 1
                ? "text-gray-700 font-medium flex items-center"
                : "text-gray-500"
            }`}
          >
            {category}
          </div>
        </div>
      ))}
    </div>
  );
}
