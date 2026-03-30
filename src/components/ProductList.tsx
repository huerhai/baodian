"use client";

import { Product } from "@/lib/products";
import ProductCard from "./ProductCard";

interface ProductListProps {
  products: Product[];
  showCompareButton?: boolean;
  selectedIds?: string[];
  onCompareSelect?: (id: string) => void;
  title?: string;
  subtitle?: string;
}

export default function ProductList({
  products,
  showCompareButton,
  selectedIds = [],
  onCompareSelect,
  title,
  subtitle,
}: ProductListProps) {
  return (
    <section>
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h2 className="section-title">{title}</h2>}
          {subtitle && <p className="section-subtitle">{subtitle}</p>}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            showCompareButton={showCompareButton}
            isSelected={selectedIds.includes(product.id)}
            onCompareSelect={onCompareSelect}
          />
        ))}
      </div>
    </section>
  );
}
