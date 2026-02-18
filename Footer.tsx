// ============================================
// Footer Component
// ============================================

export function Footer() {
  return (
    <footer className="bg-gradient-to-l from-[#1a1a2e] via-[#16213e] to-[#0f3460] text-white py-8 mt-12">
      <div className="mx-auto max-w-7xl px-4 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-[#d1a300] to-[#f0c040] rounded-xl flex items-center justify-center">
            <span className="text-xl">🏺</span>
          </div>
          <span className="text-xl font-black">أواني الكريم</span>
        </div>
        <p className="text-gray-400 text-sm mb-2">
          منتجات منزلية عالية الجودة بأسعار مناسبة
        </p>
        <p className="text-gray-500 text-xs">
          © {new Date().getFullYear()} أواني الكريم - جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
