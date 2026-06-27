"use client";

import { useCatalog } from "@/app/context/Catalogcontext";

export function Toolbar() {
    const { filters, setFilter, viewMode, setViewMode } = useCatalog();

    return (
        <section className="catalog-toolbar">
            <div className="search-box">
                <input
                    value={filters.query}
                    onChange={(e) => setFilter("query", e.target.value)}
                    aria-label="Search products"
                    placeholder="Search 5,000 products"
                />
            </div>
            <div className="toolbar-controls">
                <select value={filters.sort} onChange={(e) => setFilter("sort", e.target.value)}>
                    <option value="popular">Popular</option>
                    <option value="price-asc">Price low to high</option>
                    <option value="price-desc">Price high to low</option>
                    <option value="rating">Top rated</option>
                    <option value="newest">Newest</option>
                </select>
                <select value={filters.pageSize} onChange={(e) => setFilter("pageSize", Number(e.target.value))}>
                    <option value={12}>12 per page</option>
                    <option value={24}>24 per page</option>
                    <option value={48}>48 per page</option>
                </select>
                <button className={viewMode === "grid" ? "active" : ""} onClick={() => setViewMode("grid")}>Grid</button>
                <button className={viewMode === "list" ? "active" : ""} onClick={() => setViewMode("list")}>List</button>
            </div>
        </section>
    );
}