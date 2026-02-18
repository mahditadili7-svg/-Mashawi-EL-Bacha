// ============================================
// Categories Component
// Displays category cards that link to individual pages
// ============================================

import { categories, products } from "../data/products";

interface CategoriesProps {
  selectedCategory: string | null;
  onSelectCategory: (id: string | null) => void;
  onNavigateToCategory: (id: string) => void;
}

export function Categories({
  selectedCategory,
  onSelectCategory,
  onNavigateToCategory,
}: CategoriesProps) {
  // Get product count per category
  const getCategoryCount = (catId: string) =>
    products.filter((p) => p.category === catId).length;

  // Get price range per category
  const getCategoryPriceRange = (catId: string) => {
    const catProducts = products.filter((p) => p.category === catId);
    if (catProducts.length === 0) return { min: 0, max: 0 };
    return {
      min: Math.min(...catProducts.map((p) => p.price)),
      max: Math.max(...catProducts.map((p) => p.price)),
    };
  };

  return (
    <section className="py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-2xl md:text-3xl font-black text-gray-800 mb-2 text-center">
          <span className="bg-gradient-to-l from-[#d1a300] to-[#8B6914] bg-clip-text text-transparent">
            تصفح الأقسام
          </span>
        </h2>
        <p className="text-gray-400 text-center text-sm mb-8">
          اختر قسم لمشاهدة جميع المنتجات أو انقر على الصفحة المخصصة
        </p>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 md:gap-5">
          {categories.map((cat) => {
            const count = getCategoryCount(cat.id);
            const range = getCategoryPriceRange(cat.id);
            const isSelected = selectedCategory === cat.id;

            return (
              <div
                key={cat.id}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-300 hover:shadow-2xl ${
                  isSelected
                    ? "ring-3 ring-[#d1a300] shadow-lg shadow-amber-200/50"
                    : "shadow-md hover:shadow-xl"
                }`}
              >
                {/* Card Background with gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-10 group-hover:opacity-20 transition-opacity duration-300`}
                />

                <div className="relative bg-white/95 backdrop-blur-sm p-5 md:p-6 flex flex-col items-center text-center h-full border border-gray-100 rounded-2xl">
                  {/* Category Icon */}
                  <div
                    className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <span className="text-3xl md:text-4xl">{cat.icon}</span>
                  </div>

                  {/* Category Name */}
                  <h3 className="font-black text-gray-800 text-base md:text-lg mb-1">
                    {cat.name}
                  </h3>

                  {/* Product Count */}
                  <span className="text-xs text-gray-400 font-medium mb-2">
                    {count} منتج
                  </span>

                  {/* Price Range */}
                  <div className="text-xs text-[#d1a300] font-bold mb-4">
                    {range.min} - {range.max} درهم
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2 w-full mt-auto">
                    {/* Filter Button */}
                    <button
                      onClick={() =>
                        onSelectCategory(isSelected ? null : cat.id)
                      }
                      className={`w-full py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                        isSelected
                          ? "bg-[#d1a300] text-white"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {isSelected ? "✓ محدد" : "عرض هنا"}
                    </button>

                    {/* Navigate to Category Page */}
                    <button
                      onClick={() => onNavigateToCategory(cat.id)}
                      className={`w-full py-2 rounded-xl text-xs font-bold transition-all duration-300 bg-gradient-to-br ${cat.color} text-white hover:shadow-lg active:scale-95`}
                    >
                      صفحة القسم ←
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Show All Button */}
        {selectedCategory && (
          <div className="text-center mt-6">
            <button
              onClick={() => onSelectCategory(null)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-xl shadow-md hover:shadow-lg text-gray-600 hover:text-[#d1a300] font-bold text-sm transition-all duration-300 border border-gray-100 hover:border-amber-200"
            >
              <span>🏠</span>
              <span>عرض جميع المنتجات</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
