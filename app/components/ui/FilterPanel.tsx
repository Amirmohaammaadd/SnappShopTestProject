"use client";

import { useCatalog } from "@/app/context/Catalogcontext";

export function FilterPanel() {
    const {
        filters, setFilter, clearFilters,
        availableFilters,
        analyticsEnabled, setAnalyticsEnabled,
        columns, setColumns,
    } = useCatalog();

    return (
        <aside className="filter-panel">
            <div className="filter-heading">
                <h2>Filters</h2>
                <button onClick={clearFilters}>Reset</button>
            </div>

            <div className="filter-group">
                <p>Category</p>
                <select
                    value={filters.category}
                    onChange={(e) => setFilter("category", e.target.value)}
                >
                    <option value="">All categories</option>
                    {availableFilters.categories.map((cat: string) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            <div className="filter-group">
                <p>Brand</p>
                <div className="brand-list">
                    {availableFilters.brands.map((b: string) => (
                        <div
                            key={b}
                            className={filters.brand === b ? "brand-choice selected" : "brand-choice"}
                            role="button"
                            tabIndex={0}
                            onClick={() => setFilter("brand", filters.brand === b ? "" : b)}
                            onKeyDown={(e) => e.key === "Enter" && setFilter("brand", filters.brand === b ? "" : b)}
                        >
                            {b}
                        </div>
                    ))}
                </div>
            </div>

            <div className="filter-group price-fields">
                <p>Price</p>
                <input
                    placeholder="Min"
                    value={filters.minPrice}
                    onChange={(e) => setFilter("minPrice", e.target.value)}
                />
                <input
                    placeholder="Max"
                    value={filters.maxPrice}
                    onChange={(e) => setFilter("maxPrice", e.target.value)}
                />
            </div>

            <div className="filter-group">
                <p>Grid density</p>
                <input
                    type="range"
                    min="2"
                    max="6"
                    value={columns}
                    onChange={(e) => setColumns(Number(e.target.value))}
                />
            </div>

            <div className="filter-group analytics-row">
                <input
                    type="checkbox"
                    checked={analyticsEnabled}
                    onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                />
                <span>Analytics refresh</span>
            </div>
        </aside>
    );
}