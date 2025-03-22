type Category = {
  id: string;
  name: string;
  subcategories: Category[];
};

const flattenCategories = (categories: Category[]): string[] => {
  const result: string[] = [];

  const traverse = (cats: Category[]) => {
    cats?.forEach((cat) => {
      result?.push(cat.name);
      if (cat.subcategories.length > 0) {
        traverse(cat.subcategories);
      }
    });
  };

  traverse(categories);

  return result;
};

export function CategoryTags({ categories }: { categories: Category[] }) {
  const tags = flattenCategories(categories);

  return (
    <div className="flex flex-wrap gap-1">
      {tags?.map((tag) => (
        <span
          key={tag}
          className="px-2 py-1 bg-gray-200 rounded-full text-xs cursor-pointer hover:bg-gray-300"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
