import { Product } from "../lib/types";

export type FilterOptions = {
    categories: string[];
    brands: string[];
    totalProducts: number;
};

export type CatalogShellProps = {
    initialProducts: Product[];
    initialTotal: number;
    initialTotalPages: number;
    filters: FilterOptions;
    allProducts: Product[];
};

export type ProductResponse = {
    items: Product[];
    total: number;
    totalPages: number;
    serverTime: string;
};

export type SavedFilters = {
    query: string;
    category: string;
    selectedCategory: string;
    brand: string;
    sort: string;
    minPrice: string;
    maxPrice: string;
};


export type ProductWithScore = Product & {
    score: number;
};

export type PaginationProps = {
    page: number;
    totalPages: number;
    changePage: (page: number) => void;
};

export type PriceBand = {
  low: number;
  high: number;
  average: number;
};