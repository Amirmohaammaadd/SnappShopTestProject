"use client";

import { useCatalog } from "@/app/context/Catalogcontext";
import { formatCurrency } from "../../lib/format";

export function SummaryStrip() {
    const { total, priceBand, loading, requestLabel } = useCatalog();

    return (
        <section className="summary-strip">
            <div>
                <strong>{total.toLocaleString()}</strong>
                <span>results</span>
            </div>
            <div>
                <strong>{formatCurrency(priceBand.average || 0)}</strong>
                <span>avg price</span>
            </div>
            <div>
                <strong>{formatCurrency(priceBand.low === Number.MAX_SAFE_INTEGER ? 0 : priceBand.low)}</strong>
                <span>lowest</span>
            </div>
            <div>
                <strong>{loading ? "Syncing" : "Ready"}</strong>
                <span>{requestLabel}</span>
            </div>
        </section>
    );
}