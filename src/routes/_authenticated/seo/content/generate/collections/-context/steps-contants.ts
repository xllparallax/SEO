export const DEFAULT_INFORMATION_DATA = {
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

export const DEFAULT_BANNER_DATA = {
  desktop: "",
  mobile: "",
};

export const DEFAULT_PRODUCTS_DATA = {
  productFilters: "none" as "dynamic" | "manually" | "none",
  selectedProducts: [],
  filterDynamic: {
    category: [],
    brand: "",
    price_range: {
      min: 0,
      max: 0,
    },
    collection: "",
    seller: "",
  },
};
