"use client";

import { Product } from "@/lib/products";

interface ComparisonTableProps {
  products: Product[];
}

const comparisonItems = [
  { label: "产品名称", key: "name", span: true },
  { label: "保险公司", key: "company", span: true },
  { label: "保障范围", key: "coverage", span: true },
  { label: "保障期限", key: "term", span: true },
  { label: "年缴保费", key: "premium", span: true },
  { label: "等待期", key: "waiting", span: true },
  { label: "产品描述", key: "description", span: true },
];

export default function ComparisonTable({ products }: ComparisonTableProps) {
  if (products.length === 0) {
    return (
      <div className="card text-center py-12">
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
            d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <p className="text-gray-500 mb-2">请选择至少2个产品进行对比</p>
        <p className="text-sm text-gray-400">
          在首页点击「加入对比」按钮，然后访问对比页面
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden p-0">
      {/* Table Header */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="comparison-header text-left w-32">对比项</th>
              {products.map((product) => (
                <th key={product.id} className="comparison-header text-left">
                  <div>
                    <p className="font-bold truncate">{product.name}</p>
                    <p className="text-xs font-normal opacity-80 mt-1">
                      {product.company}
                    </p>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparisonItems.map((item, idx) => (
              <tr
                key={item.key}
                className={idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"}
              >
                <td className="comparison-label">{item.label}</td>
                {item.key === "highlights" || item.key === "exclusions" ? null : (
                  products.map((product) => (
                    <td key={product.id} className="comparison-cell text-left">
                      {item.key === "name" ? (
                        <span className="font-semibold text-primary-700">
                          {product.name}
                        </span>
                      ) : item.key === "premium" ? (
                        <span className="font-bold text-rose-600">
                          {product.premium}
                        </span>
                      ) : item.key === "waiting" ? (
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                          {product.waiting}
                        </span>
                      ) : (
                        String(product[item.key as keyof Product] || "-")
                      )}
                    </td>
                  ))
                )}
              </tr>
            ))}

            {/* Highlights */}
            <tr className="bg-gray-50/50">
              <td className="comparison-label">产品亮点</td>
              {products.map((product) => (
                <td key={product.id} className="comparison-cell text-left">
                  <div className="space-y-1">
                    {product.highlights?.map((h, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-1.5 text-xs text-gray-700"
                      >
                        <svg
                          className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>
                </td>
              ))}
            </tr>

            {/* Exclusions */}
            <tr>
              <td className="comparison-label">
                <span className="text-rose-600">免责条款</span>
              </td>
              {products.map((product) => (
                <td key={product.id} className="comparison-cell text-left">
                  <div className="space-y-1">
                    {product.exclusions?.slice(0, 4).map((e, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-1.5 text-xs text-gray-600"
                      >
                        <svg
                          className="w-3.5 h-3.5 text-rose-400 flex-shrink-0 mt-0.5"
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
                        <span className="line-clamp-1">{e}</span>
                      </div>
                    ))}
                    {product.exclusions && product.exclusions.length > 4 && (
                      <p className="text-xs text-gray-400 mt-1">
                        还有 {product.exclusions.length - 4} 项...
                      </p>
                    )}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
