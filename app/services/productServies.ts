import { ProductResponse } from "../lib/types";
import { Filters } from "../types/type";

export async function fetchProducts(
    filters: Filters,
    signal: AbortSignal
): Promise<ProductResponse> {
    const params = new URLSearchParams({
        q: filters.query,
        category: filters.category,
        brand: filters.brand,
        min: filters.minPrice,
        max: filters.maxPrice,
        sort: filters.sort,
        page: String(filters.page),
        pageSize: String(filters.pageSize),
    });

    const res = await fetch(`/api/products?${params.toString()}`, { signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
    return res.json();
}

export async function fetchAnalytics(query: string): Promise<void> {
    await fetch(`/api/products?q=${encodeURIComponent(query)}&page=1&pageSize=12`);
}
