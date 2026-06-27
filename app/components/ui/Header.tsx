"use client";

import { useCatalog } from "@/app/context/Catalogcontext";

export function Header() {
    const { cartCount } = useCatalog();

    return (
        <header className="topbar">
            <div>
                <p className="eyebrow">Snapshop Marketplace</p>
                <h1>Product Catalog</h1>
            </div>
            <div className="topbar-actions">
                <div className="cart-pill">Cart {cartCount}</div>
                <div className="status-pill" suppressHydrationWarning>
                    Updated {new Date().toLocaleTimeString()}
                </div>
            </div>
        </header>
    );
}
