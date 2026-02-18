// ============================================
// Product Card Component
// Displays individual product with add-to-cart
// ============================================

import { useState } from "react";
import type { Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-amber-200 hover:-translate-y-1">
      {/* Product Image */}
      <div className="relative h-48 md:h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            onError={() => setImgError(true)}
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-amber-50 to-amber-100">
            🏺
          </div>
        )}
        {/* Price Badge */}
        <div className="absolute top-3 left-3 bg-gradient-to-br from-[#d1a300] to-[#b8900a] text-white px-3 py-1.5 rounded-full text-sm font-bold shadow-lg">
          {product.price} درهم
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 md:p-5">
        <h3 className="font-bold text-gray-800 text-base md:text-lg mb-2 leading-tight">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mb-4 leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Add to Cart Button */}
        <button
          onClick={handleAdd}
          disabled={added}
          className={`w-full py-3 rounded-xl font-bold text-sm md:text-base transition-all duration-300 flex items-center justify-center gap-2 ${
            added
              ? "bg-green-500 text-white shadow-lg shadow-green-200"
              : "bg-gradient-to-br from-[#d1a300] to-[#8B6914] text-white hover:from-[#e0b020] hover:to-[#d1a300] shadow-md hover:shadow-xl hover:shadow-amber-300/30 active:scale-95"
          }`}
        >
          {added ? (
            <>
              <span>✔️ تمت الإضافة</span>
            </>
          ) : (
            <>
              <span>أضف إلى السلة</span>
              <span>🛒</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
