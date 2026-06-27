"use client";

import { useRouter } from "next/navigation";
import { formatCurrency, formatRating, getDiscountPercent } from "../../lib/format";
import { Product } from "../../lib/types";
import { useCatalog } from "@/app/context/Catalogcontext";

type ProductCardProps = {
    product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart, setFilter, viewMode } = useCatalog();
    const router = useRouter();

    const discount = getDiscountPercent(product);
    const urgency = product.stock === 0
        ? "Out of stock"
        : product.stock < 8
            ? `Only ${product.stock} left`
            : "In stock";

    function handleQuickFilter(e: React.MouseEvent) {
        e.stopPropagation();
        setFilter("brand", product.brand);
        setFilter("category", product.category);
        setFilter("page", 1);
    }

    return (
        <div
            className={`product-card ${viewMode}`}
            onClick={() => router.push(`/products/${product.id}`)}
        >
            <div
                className="product-art"
                style={{ background: `linear-gradient(135deg, ${product.color}, hsl(${product.imageSeed}, 72%, 78%))` }}
            >
                <span>{product.category}</span>
            </div>
            <div className="product-body">
                <div className="product-title-row">
                    <h3>{product.name}</h3>
                    {discount ? <span className="discount">{discount}%</span> : null}
                </div>
                <p className="product-meta">{product.brand} - {product.subCategory}</p>
                <div className="rating-row">
                    <span>{formatRating(product.rating)} star</span>
                    <small>{product.reviewCount} reviews</small>
                </div>
                <div className="price-row">
                    <strong>{formatCurrency(product.price)}</strong>
                    <del>{formatCurrency(product.originalPrice)}</del>
                </div>
                <div className="tag-row">
                    {product.tags.map((tag: string) => (
                        <span key={tag}>{tag}</span>
                    ))}
                </div>
                <div className="card-actions">
                    <button
                        disabled={product.stock === 0}
                        onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                    >
                        Add
                    </button>
                    <div className="quick-filter" onClick={handleQuickFilter}>
                        Similar
                    </div>
                    <span className={product.stock === 0 ? "stock empty" : "stock"}>
                        {urgency}
                    </span>
                </div>
            </div>
        </div>
    );
}