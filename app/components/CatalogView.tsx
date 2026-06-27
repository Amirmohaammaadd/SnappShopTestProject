"use client";

import { FilterPanel } from "./ui/FilterPanel";
import { Header } from "./ui/Header";
import { ProductsPanel } from "./ui/ProducPanel";
import { SummaryStrip } from "./ui/SummaryStrip";
import { Toolbar } from "./ui/Toolbar";

 
export function CatalogView() {
    return (
        <main className="shop-page">
            <Header />
            <Toolbar />
            <SummaryStrip />
            <div className="catalog-layout">
                <FilterPanel />
                <ProductsPanel />
            </div>
        </main>
    );
}
 