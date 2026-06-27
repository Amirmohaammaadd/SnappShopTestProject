"use client";

import { useRouter } from "next/navigation";
import { Product } from "../../lib/types";
import { ProductCard } from "./ProductCard";
import { Pagination } from "./Pagination";
import { useCatalog } from "@/app/context/Catalogcontext";

export function ProductsPanel() {
    const {
        products, merchandisingList,
        loading, filters, totalPages,
        lastServerTime, lastRequestKey,
        viewMode, columns,
    } = useCatalog();
    const router = useRouter();

    return (
        <section className="products-panel">
            <div className="panel-heading">
                <div>
                    <h2>Recommended for today</h2>
                    <p>
                        Showing page {filters.page} of {totalPages}.{" "}
                        Last server update {lastServerTime || "not synced"}.{" "}
                        Request {lastRequestKey || "initial"}.
                    </p>
                </div>
                {loading ? <span className="loading-dot">Loading</span> : null}
            </div>

            <div className="merch-row">
                {merchandisingList.map((product: Product) => (
                    <div
                        key={product.id}
                        className="mini-product"
                        onClick={() => router.push(`/products/${product.id}`)}
                    >
                        <span style={{ background: product.color }} />
                        <p>{product.name}</p>
                    </div>
                ))}
            </div>

            <div
                className={viewMode === "grid" ? "product-grid" : "product-list"}
                style={{ "--columns": columns } as React.CSSProperties}
            >
                {products.map((product: Product, index: number) => (
                    <ProductCard key={`${product.id}-${index}`} product={product} />
                ))}
            </div>

            <Pagination />
        </section>
    );
}