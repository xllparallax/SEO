import { GenerationData } from "../-types";

export const DEFAULT_INFORMATION_DATA: GenerationData["information"] = {
  title: "",
  url: "",
  searchQuery: "",
  textReference: "",
  keywords_content: [],
  keywords_meta_content: [],
  tree_categories: [],
  links: [],
  hyperlinks: [],
  isUrlManuallyEdited: false,
};

export const DEFAULT_BANNER_DATA: GenerationData["banner"] = {
  desktop: "",
  mobile: "",
};

export const DEFAULT_PRODUCTS_DATA: GenerationData["products"] = {
  selectedProducts: [],
  productFilters: "none",
  filterDynamic: {
    category: [],
    brand: [],
    price_range: { min: 0, max: 0 },
    collection: [],
    seller: [],
  },
  fetchedProducts: [],
  isLoading: false,
};
