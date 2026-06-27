"use client";

import React, { createContext, FC, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useProductLoader } from "../hooks/useProductLoader";
import { CatalogContextValue, CatalogShellProps, Filters, PriceBand, ProductWithScore, SavedFilters } from "../types/type";
import useDebounce from "../lib/hooks/useDebounce";
import { Product } from "../lib/types";
import { fetchAnalytics } from "../services/productServies";

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function useCatalog(): CatalogContextValue {
    const context = useContext(CatalogContext);
    if (!context) throw new Error("useCatalog must be used within CatalogProvider");
    return context;
}

const DEFAULT_FILTERS: Filters = {
    query: "",
    category: "",
    brand: "",
    minPrice: "",
    maxPrice: "",
    sort: "popular",
    page: 1,
    pageSize: 24,
};

function getInitialColumns(): number {
    if (typeof window === "undefined") return 4;
    return Number(window.localStorage.getItem("catalogColumns") || (window.innerWidth > 1180 ? 5 : 2));
}

function getInitialFilters(searchParams: URLSearchParams): Filters {
    if (searchParams.toString().length > 0) {
        return {
            query: searchParams.get("q") || "",
            category: searchParams.get("category") || "",
            brand: searchParams.get("brand") || "",
            minPrice: searchParams.get("min") || "",
            maxPrice: searchParams.get("max") || "",
            sort: searchParams.get("sort") || "popular",
            page: Number(searchParams.get("page") || 1),
            pageSize: 24,
        };
    }

    try {
        const saved = typeof window !== "undefined"
            ? window.localStorage.getItem("snapshop-filters")
            : null;
        if (saved) {
            const parsed: SavedFilters = JSON.parse(saved);
            return { ...DEFAULT_FILTERS, ...parsed, page: 1, pageSize: 24 };
        }
    } catch {
        return DEFAULT_FILTERS
    }

    return DEFAULT_FILTERS;
}


export const CatalogProvider: FC<CatalogShellProps & { children: React.ReactNode }> = ({
    allProducts,
    filters: availableFilters,
    initialProducts,
    initialTotal,
    initialTotalPages,
    children,
}) => {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();

    const [columns, setColumnsState] = useState(getInitialColumns);
    const [viewMode, setViewMode] = useState("grid");
    const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
    const [cartCount, setCartCount] = useState(0);

    const [filters, setFilters] = useState<Filters>(() => getInitialFilters(searchParams));

    const filtersRef = useRef(filters);
    useEffect(() => { filtersRef.current = filters; }, [filters]);

    const { debouncedValue: debouncedQuery } = useDebounce({ value: filters.query, delay: 500 });

    const {
        load,
        products, total, totalPages,
        loading, requestLabel, lastServerTime, lastRequestKey,
    } = useProductLoader(initialProducts, initialTotal, initialTotalPages);

    const priceBand = useMemo<PriceBand>(
        () => products.reduce(
            (acc, p: Product) => ({
                low: Math.min(acc.low, p.price),
                high: Math.max(acc.high, p.price),
                average: acc.average + p.price / Math.max(1, products.length),
            }),
            { low: Number.MAX_SAFE_INTEGER, high: 0, average: 0 }
        ),
        [products]
    );

    const merchandisingList = useMemo(
        () => allProducts
            .map((p: ProductWithScore) => {
                let score = 0;
                const text = `${p.name}${p.description}${p.category}${p.brand}`;
                for (let i = 0; i < text.length; i++) score += text.charCodeAt(i) % 11;
                return { ...p, score: score + p.popularity + (p.freeShipping ? 400 : 0) };
            })
            .sort((a: ProductWithScore, b: ProductWithScore) => b.score - a.score)
            .slice(0, 5),
        [allProducts]
    );

    async function loadProducts(reason: string, overrides: Partial<Filters> = {}) {
        await load(reason, { ...filtersRef.current, ...overrides });
    }

    useEffect(() => {
        setFilters(prev => ({ ...prev, page: 1 }));
        loadProducts("filter-change", { query: debouncedQuery, page: 1 });
    }, [debouncedQuery, filters.category, filters.brand, filters.sort, filters.minPrice, filters.maxPrice, filters.pageSize]);

    useEffect(() => {
        loadProducts("page-change");
    }, [filters.page]);

    useEffect(() => {
        const params = new URLSearchParams();
        if (filters.query) params.set("q", filters.query);
        if (filters.category) params.set("category", filters.category);
        if (filters.brand) params.set("brand", filters.brand);
        if (filters.minPrice) params.set("min", filters.minPrice);
        if (filters.maxPrice) params.set("max", filters.maxPrice);
        if (filters.sort !== "popular") params.set("sort", filters.sort);
        if (filters.page > 1) params.set("page", String(filters.page));

        router.replace(
            params.toString() ? `${pathname}?${params.toString()}` : pathname,
            { scroll: false }
        );
    }, [filters, pathname, router]);

    useEffect(() => {
        try {
            window.localStorage.setItem("snapshop-filters", JSON.stringify(filters));
        } catch { }
    }, [filters]);

    useEffect(() => {
        if (!analyticsEnabled || !debouncedQuery) return;
        fetchAnalytics(debouncedQuery).catch(() => { });
    }, [debouncedQuery, analyticsEnabled]);


    function setFilter<K extends keyof Filters>(key: K, value: Filters[K]) {
        setFilters(prev => ({ ...prev, [key]: value }));
    }

    function clearFilters() {
        setFilters({ ...DEFAULT_FILTERS });
    }

    function changePage(nextPage: number) {
        setFilter("page", Math.max(1, Math.min(totalPages, nextPage)));
    }

    function addToCart(product: Product) {
        setCartCount(c => c + 1);
        try { window.localStorage.setItem("lastAddedProduct", product.id); } catch { }
    }

    function setColumns(n: number) {
        setColumnsState(n);
        try { window.localStorage.setItem("catalogColumns", String(n)); } catch { }
    }

    return (
        <CatalogContext.Provider value={{
            products, total, totalPages, priceBand, merchandisingList,
            loading, requestLabel, lastServerTime, lastRequestKey,
            cartCount, addToCart,
            filters, setFilter, clearFilters, availableFilters,
            changePage,
            columns, setColumns, viewMode, setViewMode,
            analyticsEnabled, setAnalyticsEnabled,
        }}>
            {children}
        </CatalogContext.Provider>
    );
};