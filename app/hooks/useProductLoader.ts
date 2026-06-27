import { useRef, useState } from "react";
import { Product, ProductResponse } from "../lib/types";
import { Filters, UseProductLoaderReturn } from "../types/type";
import { fetchProducts } from "../services/productServies";

export function useProductLoader(
    initialProducts: Product[],
    initialTotal: number,
    initialTotalPages: number,
): UseProductLoaderReturn {
    const abortRef = useRef<AbortController | null>(null);

    const [products, setProducts] = useState<Product[]>(initialProducts);
    const [total, setTotal] = useState(initialTotal);
    const [totalPages, setTotalPages] = useState(initialTotalPages);
    const [loading, setLoading] = useState(false);
    const [requestLabel, setRequestLabel] = useState("initial");
    const [lastServerTime, setLastServerTime] = useState("");
    const [lastRequestKey, setLastRequestKey] = useState("");

    async function load(reason: string, filters: Filters): Promise<ProductResponse | null> {
        abortRef.current?.abort();
        abortRef.current = new AbortController();
        const signal = abortRef.current.signal;

        setLoading(true);
        setRequestLabel(reason);
        setLastRequestKey(new URLSearchParams({
            q: filters.query,
            category: filters.category,
            brand: filters.brand,
            min: filters.minPrice,
            max: filters.maxPrice,
            sort: filters.sort,
            page: String(filters.page),
            pageSize: String(filters.pageSize),
        }).toString());

        try {
            const data = await fetchProducts(filters, signal);
            setProducts(data.items);
            setTotal(data.total);
            setTotalPages(data.totalPages);
            setLastServerTime(data.serverTime);
            return data;
        } catch (err) {
            if ((err as Error).name === "AbortError") return null;
            console.error("useProductLoader: load failed:", err);
            return null;
        } finally {
            if (!signal.aborted) setLoading(false);
        }
    }

    return { load, products, total, totalPages, loading, requestLabel, lastServerTime, lastRequestKey };
}