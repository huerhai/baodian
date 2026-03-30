"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProductsByIds, Product } from "@/lib/products";
import ComparisonTable from "@/components/ComparisonTable";
import ProductList from "@/components/ProductList";
import { mockProducts } from "@/lib/products";

function CompareContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const idsParam = searchParams.get("ids") || "";
  const [selectedIds, setSelectedIds] = useState<string[]>(
    idsParam ? idsParam.split(",") : []
  );
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    if (selectedIds.length > 0) {
      setProducts(getProductsByIds(selectedIds));
    } else {
      setProducts([]);
    }
  }, [selectedIds]);

  const handleCompareSelect = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((i) => i !== id);
      }
      if (prev.length >= 3) {
        alert("最多只能选择3个产品进行对比");
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleUpdateUrl = () => {
    if (selectedIds.length >= 2) {
      router.push(`/compare?ids=${selectedIds.join(",")}`, { scroll: false });
    }
  };

  useEffect(() => {
    handleUpdateUrl();
  }, [selectedIds]);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-white border-b border-gray-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-primary-600 mb-4 transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            返回产品列表
          </Link>

          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                产品对比
              </h1>
              <p className="text-gray-500">
                {products.length >= 2
                  ? `正在对比 ${products.length} 个产品`
                  : "请选择至少2个产品进行对比"}
              </p>
            </div>
            {selectedIds.length > 0 && (
              <button
                onClick={() => setSelectedIds([])}
                className="btn-secondary text-sm"
              >
                清空选择
              </button>
            )}
          </div>

          {/* Selected Products Pills */}
          {selectedIds.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {selectedIds.map((id) => {
                const product = mockProducts.find((p) => p.id === id);
                return (
                  <span
                    key={id}
                    className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-3 py-1.5 rounded-full text-sm font-medium"
                  >
                    {product?.name || id}
                    <button
                      onClick={() => handleCompareSelect(id)}
                      className="hover:bg-primary-100 rounded-full p-0.5 transition-colors"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M6 18L18 6M6 6l12 12"
                        />
                      </svg>
                    </button>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="max-w-6xl mx-auto px-4 py-8">
        {products.length >= 2 ? (
          <div className="mb-8">
            <ComparisonTable products={products} />
          </div>
        ) : (
          <div className="card text-center py-12 mb-8">
            <svg
              className="w-16 h-16 text-gray-300 mx-auto mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
              />
            </svg>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              选择至少2个产品
            </h3>
            <p className="text-gray-500 text-sm mb-4">
              从下方列表选择产品，或返回首页点击「加入对比」
            </p>
          </div>
        )}

        {/* Quick Add Products */}
        <div className="mt-8">
          <ProductList
            products={mockProducts}
            showCompareButton
            selectedIds={selectedIds}
            onCompareSelect={handleCompareSelect}
            title="添加更多产品"
            subtitle="选择一个或多个产品加入对比（最多3个）"
          />
        </div>
      </section>

      {/* Tips */}
      <section className="bg-primary-50 border-t border-primary-100 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-sm font-bold text-primary-800 mb-3 flex items-center gap-2">
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            对比小贴士
          </h3>
          <ul className="space-y-2 text-sm text-primary-700">
            <li className="flex items-start gap-2">
              <span className="text-primary-400 mt-0.5">•</span>
              <span>
                <strong>等待期</strong>：等待期越短越好，90天比180天更有利
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-400 mt-0.5">•</span>
              <span>
                <strong>保障范围</strong>：重疾种类越多越好，同时关注高发疾病是否覆盖
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-400 mt-0.5">•</span>
              <span>
                <strong>免责条款</strong>：仔细阅读责任免除，常见免责包括酒驾、战争等
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-400 mt-0.5">•</span>
              <span>
                <strong>保费</strong>：保费与保障范围需综合权衡，不一定越贵越好
              </span>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full" />
        </div>
      }
    >
      <CompareContent />
    </Suspense>
  );
}
