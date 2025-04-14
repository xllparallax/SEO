import { Select } from "../ui/select";
import { Skeleton } from "../ui/skeleton";
import { useGetCategoryTree } from "../../collections/generate/hooks/use-get-categoy-tree";
import { useEffect, useState } from "react";
import { QuerysProps, SelectedProps } from "../add-products-vtex";

interface Props {
  selected: SelectedProps;
  setSelected: React.Dispatch<React.SetStateAction<SelectedProps>>;
  setQuery: React.Dispatch<React.SetStateAction<QuerysProps>>;
}

interface CategoryOption {
  id: string;
  name: string;
  label: string;
  level_two?: CategoryOption[];
}

interface LevelTwoOption {
  id: string;
  name: string;
  label: string;
  level_three?: CategoryOption[];
}

export function CategoryTree({ selected, setSelected, setQuery }: Props) {
  const { data, isLoading } = useGetCategoryTree();

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryOption | null>(null);

  const [selectedLevelTwo, setSelectedLevelTwo] =
    useState<LevelTwoOption | null>(null);

  const [selectedLevelThree, setSelectedLevelThree] =
    useState<CategoryOption | null>(null);

  const categoryOptions =
    data?.map((cat: CategoryOption) => ({
      value: cat.id,
      label: cat.label || cat.name,
    })) || [];

  const levelTwoOptions =
    selectedCategory?.level_two?.map((cat: CategoryOption) => ({
      value: cat.id,
      label: cat.label || cat.name,
    })) || [];

  const levelThreeOptions =
    selectedLevelTwo?.level_three?.map((cat: CategoryOption) => ({
      value: cat.id,
      label: cat.label || cat.name,
    })) || [];

  useEffect(() => {
    if (data && data.length > 0) {
      if (selected.category1) {
        const category = data.find(
          (c: CategoryOption) => c.id === selected.category1
        );
        if (category) {
          setSelectedCategory(category);

          if (selected.category2 && category.level_two) {
            const levelTwo = category.level_two.find(
              (c: CategoryOption) => c.id === selected.category2
            );
            if (levelTwo) {
              setSelectedLevelTwo(levelTwo as LevelTwoOption);

              if (selected.category3 && levelTwo.level_three) {
                const levelThree = levelTwo.level_three.find(
                  (c: CategoryOption) => c.id === selected.category3
                );
                if (levelThree) {
                  setSelectedLevelThree(levelThree);
                }
              }
            }
          }
        }
      }
    }
  }, [data, selected.category1, selected.category2, selected.category3]);

  const handleCategoryChange = (value: string) => {
    const category = data?.find((c: CategoryOption) => c.id === value) || null;

    setSelectedCategory(category);
    setSelectedLevelTwo(null);
    setSelectedLevelThree(null);

    setSelected((prev: SelectedProps) => ({
      ...prev,
      category1: category?.id || "",
      category2: "",
      category3: "",
    }));

    setQuery((prev) => ({
      ...prev,
      category1: category?.id || "",
      category2: "",
      category3: "",
    }));
  };

  const handleLevelTwoChange = (value: string) => {
    if (!selectedCategory) return;

    const levelTwo =
      selectedCategory.level_two?.find((c) => c.id === value) || null;

    setSelectedLevelTwo(levelTwo);
    setSelectedLevelThree(null);

    setSelected((prev: SelectedProps) => ({
      ...prev,
      category2: levelTwo?.id || "",
      category3: "",
    }));

    setQuery((prev) => ({
      ...prev,
      category2: levelTwo?.id || "",
      category3: "",
    }));
  };

  const handleLevelThreeChange = (value: string) => {
    if (!selectedLevelTwo) return;

    const levelThree =
      selectedLevelTwo.level_three?.find((c) => c.id === value) || null;

    setSelectedLevelThree(levelThree);

    setSelected((prev: SelectedProps) => ({
      ...prev,
      category3: levelThree?.id || "",
    }));

    setQuery((prev) => ({
      ...prev,
      category3: levelThree?.id || "",
    }));
  };

  return isLoading ? (
    <Skeleton h="2rem" />
  ) : (
    <div className="flex flex-col gap-3">
      <div className="w-full max-w-xs">
        <Select
          options={categoryOptions}
          value={selected.category1}
          onChange={handleCategoryChange}
          placeholder="Categoría principal..."
          className="w-full bg-gray-50 text-xs text-gray-400 border-none"
        />
      </div>

      {selectedCategory &&
        selectedCategory.level_two &&
        selectedCategory.level_two.length > 0 && (
          <div className="w-full max-w-xs">
            <Select
              options={levelTwoOptions}
              value={selected.category2}
              onChange={handleLevelTwoChange}
              placeholder="Subcategoría..."
              className="w-full bg-gray-50 text-xs text-gray-400 border-none"
            />
          </div>
        )}

      {selectedLevelTwo &&
        selectedLevelTwo.level_three &&
        selectedLevelTwo.level_three.length > 0 && (
          <div className="w-full max-w-xs">
            <Select
              options={levelThreeOptions}
              value={selected.category3}
              onChange={handleLevelThreeChange}
              placeholder="Categoría terciaria..."
              className="w-full bg-gray-50 text-xs text-gray-400 border-none"
            />
          </div>
        )}
    </div>
  );
}
