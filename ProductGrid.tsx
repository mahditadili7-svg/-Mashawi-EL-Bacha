// ============================================
// Product Grid Component
// Displays filtered products in a grid layout
// ============================================

import { products, categories } from "../data/products";
import type { Product } from "../data/products";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  selectedCategory: string | null;
  onAddToCart: (product: Product) => void;
}

export function ProductGrid({ selectedCategory, onAddToCart }: ProductGridProps) {
  // Filter products based on selected category
  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  // Get category name for display
  const categoryName = selectedCategory
    ? categories.find((c) => c.id === selectedCategory)?.name || "المنتجات"
    : "جميع المنتجات";

  return (
    <section className="py-6 md:py-10">
      <div className="mx-auto max-w-7xl px-4">
        {/* Section Title */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-black text-gray-800">
            {categoryName}
            <span className="text-sm font-normal text-gray-400 mr-2">
              ({filteredProducts.length} منتج)
            </span>
          </h2>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
              />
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
  );
}
