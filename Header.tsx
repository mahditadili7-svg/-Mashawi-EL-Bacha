// ============================================
// Header Component
// Top navigation bar with logo and cart button
// ============================================

interface HeaderProps {
  onCartOpen: () => void;
  cartCount: number;
}

export function Header({ onCartOpen, cartCount }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-l from-[#1a1a2e] via-[#16213e] to-[#0f3460] shadow-xl">
      <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-[#d1a300] to-[#f0c040] rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
            <span className="text-2xl">🏺</span>
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              أواني الكريم
            </h1>
            <p className="text-xs text-amber-300/80 font-medium">منتجات منزلية عالية الجودة</p>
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
  );
}
