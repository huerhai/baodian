import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "保典 - 保险条款智能解读",
  description: "保险条款智能解读工具，AI解读并对比健康险产品",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        <Header />
        <main className="min-h-screen">{children}</main>
        <footer className="bg-white border-t border-gray-100 py-6 mt-12">
          <div className="max-w-6xl mx-auto px-4 text-center text-sm text-gray-500">
            <p>© 2026 保典 · 保险条款智能解读工具</p>
            <p className="mt-1 text-xs">本工具仅供参考，具体保险条款以官方文档为准</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
