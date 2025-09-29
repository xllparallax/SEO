export interface LayoutProps {
  children: React.ReactNode;
}

export interface FilterDropdownProps {
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
}

export interface ComponentMode {
  type: string;
  label: string;
  description: string;
}

export interface CategoryMode extends ComponentMode {
  type:
    | "best_sellers"
    | "new_arrivals"
    | "top_performing_subcategories"
    | "personalized_sort"
    | "trending_categories"
    | "seasonal_categories";
}

export interface RecommenderMode extends ComponentMode {
  type:
    | "most_popular_alternatives"
    | "frequently_bought_together"
    | "personalized_recommendations"
    | "trending_products"
    | "new_arrivals"
    | "price_similar";
}
