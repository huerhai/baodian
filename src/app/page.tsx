"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProductList from "@/components/ProductList";
import { mockProducts } from "@/lib/products";

export default function HomePage() {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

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

  const handleCompare = () => {
    if (selectedIds.length < 2) {
      alert("请至少选择2个产品进行对比");
      return;
    }
    router.push(`/compare?ids=${selectedIds.join(",")}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-primary-600 to-primary-700 text-white py-16 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-1.5 text-sm mb-6">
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
                d="M13 10V3L4 14h7v7l9-11h-7z"
              />
            </svg>
            <span>AI 驱动的智能分析</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            保典 · 保险条款智能解读
          </h1>
          <p className="text-primary-100 text-lg max-w-2xl mx-auto mb-8">
            告别枯燥的保险条款文档，AI 助手帮您快速理解产品要点，轻松对比多家公司的健康险产品
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-primary-100">
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-primary-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span>5+ 主流保险公司</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-primary-200"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                />
              </svg>
              <span>MiniMax M2.7 AI</span>
            </div>
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-primary-200"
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
              <span>免费使用</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product List Section */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        {/* Compare Action Bar */}
        {selectedIds.length > 0 && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
            <div className="bg-gray-900 text-white rounded-2xl px-6 py-4 shadow-2xl flex items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="badge-blue text-sm">
                  已选 {selectedIds.length}/3
                </span>
                <span className="text-sm text-gray-300">
                  {selectedIds
                    .map((id) => mockProducts.find((p) => p.id === id)?.name)
                    .join(" · ")}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setSelectedIds([])}
                  className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-white transition-colors"
                >
                  清空
                </button>
                <button
                  onClick={handleCompare}
                  className="btn-primary text-sm py-2"
                >
                  开始对比
                </button>
              </div>
            </div>
          </div>
        )}

        <ProductList
          products={mockProducts}
          showCompareButton
          selectedIds={selectedIds}
          onCompareSelect={handleCompareSelect}
          title="热门健康险产品"
          subtitle="选择您感兴趣的产品，点击「查看详情」进行 AI 解读，或「加入对比」进行多产品比较"
        />
      </section>

      {/* How It Works */}
      <section className="bg-white border-t border-gray-100 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-2">如何使用</h2>
          <p className="section-subtitle text-center mb-12">
            三步轻松读懂保险条款
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "选择产品",
                desc: "浏览产品列表，选择您感兴趣的保险产品",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                ),
              },
              {
                step: "02",
                title: "粘贴条款",
                desc: "将保险条款文本粘贴到文本框中，点击 AI 解读",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                ),
              },
              {
                step: "03",
                title: "获取分析",
                desc: "AI 自动提取保障范围、等待期、免责条款等关键信息",
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                ),
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg
                    className="w-8 h-8 text-primary-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    {item.icon}
                  </svg>
                </div>
                <span className="text-5xl font-bold text-primary-100 block mb-2">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
