// ============================================
// Category Page Component
// Dedicated full page for each product category
// ============================================

import { useState } from "react";
import { products, categories } from "../data/products";
import type { Product } from "../data/products";
import { ProductCard } from "./ProductCard";

interface CategoryPageProps {
  categoryId: string;
  onAddToCart: (product: Product) => void;
  onGoBack: () => void;
  onCartOpen: () => void;
  cartCount: number;
}

export function CategoryPage({
  categoryId,
  onAddToCart,
  onGoBack,
  onCartOpen,
  cartCount,
}: CategoryPageProps) {
  const [sortBy, setSortBy] = useState<"default" | "price-asc" | "price-desc">("default");

  // Find the category info
  const category = categories.find((c) => c.id === categoryId);
  if (!category) return null;

  // Get products for this category
  let categoryProducts = products.filter((p) => p.category === categoryId);

  // Apply sorting
  if (sortBy === "price-asc") {
    categoryProducts = [...categoryProducts].sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    categoryProducts = [...categoryProducts].sort((a, b) => b.price - a.price);
  }

  // Calculate category stats
  const minPrice = Math.min(...categoryProducts.map((p) => p.price));
  const maxPrice = Math.max(...categoryProducts.map((p) => p.price));

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf8f0] via-white to-[#f5f0e0]">
      {/* Category Header */}
      <header className="sticky top-0 z-40 bg-gradient-to-l from-[#1a1a2e] via-[#16213e] to-[#0f3460] shadow-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          {/* Back Button + Logo */}
          <div className="flex items-center gap-3">
            <button
              onClick={onGoBack}
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all duration-200 text-lg"
            >
              ←
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-[#d1a300] to-[#f0c040] rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
              <span className="text-xl">🏺</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-black text-white tracking-tight">
                أواني الكريم
              </h1>
              <p className="text-xs text-amber-300/80 font-medium">{category.name}</p>
            </div>
          </div>

          {/* Cart Button */}
          <button
            onClick={onCartOpen}
            className="relative bg-gradient-to-br from-[#d1a300] to-[#b8900a] hover:from-[#e0b020] hover:to-[#d1a300] text-white px-5 py-2.5 rounded-xl font-bold text-sm md:text-base transition-all duration-300 shadow-lg shadow-amber-500/30 hover:shadow-amber-500/50 hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <span>عرض السلة</span>
            <span className="text-xl">🛒</span>
            {cartCount > 0 && (
              <span className="absolute -top-2 -left-2 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold animate-bounce shadow-lg">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Category Hero Banner */}
      <section className={`relative bg-gradient-to-l ${category.color} overflow-hidden`}>
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-5 right-10 w-32 h-32 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-5 left-10 w-48 h-48 bg-white rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-10 md:py-16">
          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
            {/* Category Icon */}
            <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center shadow-2xl border border-white/30">
              <span className="text-5xl md:text-7xl">{category.icon}</span>
            </div>

            {/* Category Info */}
            <div className="text-center md:text-right flex-1">
              <h2 className="text-3xl md:text-5xl font-black text-white mb-3">
                {category.name}
              </h2>
              <p className="text-white/80 text-base md:text-lg max-w-xl leading-relaxed">
                اكتشفوا مجموعتنا المتنوعة من {category.name} بجودة عالية وأثمنة مناسبة.
                نوفر لكم أفضل المنتجات المنزلية.
              </p>

              {/* Stats */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-5">
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20">
                  <span className="text-white/70 text-xs">عدد المنتجات</span>
                  <p className="text-white font-black text-lg">{categoryProducts.length}</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20">
                  <span className="text-white/70 text-xs">أقل سعر</span>
                  <p className="text-white font-black text-lg">{minPrice} درهم</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20">
                  <span className="text-white/70 text-xs">أعلى سعر</span>
                  <p className="text-white font-black text-lg">{maxPrice} درهم</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar: Sort + Back */}
      <div className="mx-auto max-w-7xl px-4 py-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white rounded-2xl shadow-md p-4 border border-gray-100">
          {/* Back to main */}
          <button
            onClick={onGoBack}
            className="flex items-center gap-2 text-gray-500 hover:text-[#d1a300] transition-colors font-bold text-sm"
          >
            <span>←</span>
            <span>الرجوع للصفحة الرئيسية</span>
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-sm font-medium">ترتيب حسب:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "default" | "price-asc" | "price-desc")}
              className="px-3 py-2 rounded-xl border-2 border-gray-200 focus:border-[#d1a300] outline-none transition-all duration-300 text-gray-700 text-sm bg-gray-50 focus:bg-white appearance-none cursor-pointer"
            >
              <option value="default">الافتراضي</option>
              <option value="price-asc">السعر: من الأقل للأعلى</option>
              <option value="price-desc">السعر: من الأعلى للأقل</option>
            </select>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="pb-10">
        <div className="mx-auto max-w-7xl px-4">
          {categoryProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {categoryProducts.map((product, index) => (
                <div
                  key={product.id}
                  style={{ animationDelay: `${index * 0.05}s` }}
                  className="animate-[slideUp_0.4s_ease-out_both]"
                >
                  <ProductCard product={product} onAddToCart={onAddToCart} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">📦</div>
              <p className="text-gray-500 text-lg">لا توجد منتجات في هذا القسم حالياً</p>
            </div>
          )}
        </div>
      </section>

      {/* Floating Cart Button (Mobile) */}
      <button
        onClick={onCartOpen}
        className="fixed bottom-6 left-6 z-30 md:hidden w-16 h-16 bg-gradient-to-br from-[#d1a300] to-[#8B6914] text-white rounded-full shadow-2xl shadow-amber-500/40 flex items-center justify-center text-2xl hover:scale-110 active:scale-95 transition-all duration-300"
      >
        🛒
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center font-bold shadow-lg">
            {cartCount}
          </span>
        )}
      </button>
    </div>
  );
}
