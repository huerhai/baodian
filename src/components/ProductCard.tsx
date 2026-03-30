import Link from "next/link";
import { Product } from "@/lib/products";

interface ProductCardProps {
  product: Product;
  showCompareButton?: boolean;
  onCompareSelect?: (id: string) => void;
  isSelected?: boolean;
}

export default function ProductCard({
  product,
  showCompareButton,
  onCompareSelect,
  isSelected,
}: ProductCardProps) {
  return (
    <div
      className={`card group relative ${
        isSelected ? "ring-2 ring-primary-500 ring-offset-2" : ""
      }`}
    >
      {/* Company Badge */}
      <div className="flex items-center justify-between mb-4">
        <span className="badge-blue">{product.company}</span>
        <span className="text-xs text-gray-400 font-mono">#{product.id}</span>
      </div>

      {/* Product Name */}
      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
        {product.name}
      </h3>

      {/* Description */}
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">
        {product.description}
      </p>

      {/* Key Info Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="tag-item">
          <svg
            className="w-4 h-4 text-primary-500 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="truncate">{product.coverage}</span>
        </div>
        <div className="tag-item">
          <svg
            className="w-4 h-4 text-amber-500 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>等待期 {product.waiting}</span>
        </div>
        <div className="tag-item">
          <svg
            className="w-4 h-4 text-emerald-500 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <span>{product.term}</span>
        </div>
        <div className="tag-item">
          <svg
            className="w-4 h-4 text-rose-500 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span className="truncate">{product.premium}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <Link
          href={`/product/${product.id}`}
          className="btn-primary flex-1 text-center text-sm"
        >
          查看详情
        </Link>
        {showCompareButton && onCompareSelect && (
          <button
            onClick={() => onCompareSelect(product.id)}
            className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
              isSelected
                ? "bg-primary-600 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600"
            }`}
          >
            {isSelected ? "已选择" : "加入对比"}
          </button>
        )}
      </div>
    </div>
  );
}
