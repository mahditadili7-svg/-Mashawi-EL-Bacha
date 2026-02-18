// ============================================
// Main App Component
// Entry point for أواني الكريم e-commerce website
// Supports: main page, category pages, confirmation
// ============================================

import { useState, useCallback, useEffect } from "react";
import { Header } from "./components/Header";
import { Categories } from "./components/Categories";
import { ProductGrid } from "./components/ProductGrid";
import { CustomerForm } from "./components/CustomerForm";
import { CartPopup } from "./components/CartPopup";
import { ConfirmationPage } from "./components/ConfirmationPage";
import { CategoryPage } from "./components/CategoryPage";
import { Footer } from "./components/Footer";
import {
  getCart,
  addToCart,
  updateQuantity,
  removeFromCart,
  getCartCount,
} from "./utils/cart";
import type { CartItem } from "./utils/cart";
import type { Product } from "./data/products";

// Page state type — supports main, confirmation, and individual category pages
type Page =
  | { type: "main" }
  | { type: "confirmation" }
  | { type: "category"; categoryId: string };

export function App() {
  // ---- State Management ----
  const [page, setPage] = useState<Page>({ type: "main" });
  const [cart, setCart] = useState<CartItem[]>(getCart());
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Customer info state
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerCity, setCustomerCity] = useState("");

  // Order confirmation data
  const [orderData, setOrderData] = useState({
    name: "",
    phone: "",
    city: "",
    total: 0,
    orderNumber: "",
  });

  // Cart count for badge
  const [cartCount, setCartCount] = useState(getCartCount());

  // Sync cart count whenever cart changes
  useEffect(() => {
    setCartCount(cart.reduce((sum, item) => sum + item.quantity, 0));
  }, [cart]);

  // ---- Cart Operations ----

  /** Add product to cart */
  const handleAddToCart = useCallback((product: Product) => {
    const updatedCart = addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
    });
    setCart([...updatedCart]);
  }, []);

  /** Update item quantity */
  const handleUpdateQuantity = useCallback((id: string, qty: number) => {
    const updatedCart = updateQuantity(id, qty);
    setCart([...updatedCart]);
  }, []);

  /** Remove item from cart */
  const handleRemoveItem = useCallback((id: string) => {
    const updatedCart = removeFromCart(id);
    setCart([...updatedCart]);
  }, []);

  /** Open cart popup */
  const openCart = useCallback(() => setCartOpen(true), []);

  /** Close cart popup */
  const closeCart = useCallback(() => setCartOpen(false), []);

  /** Navigate to a dedicated category page */
  const navigateToCategory = useCallback((categoryId: string) => {
    setPage({ type: "category", categoryId });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  /** Go back to main page */
  const goToMain = useCallback(() => {
    setPage({ type: "main" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  /** Handle successful order */
  const handleOrderSuccess = useCallback(() => {
    const orderNumber = `AK${Date.now().toString().slice(-6)}`;
    setOrderData({
      name: customerName,
      phone: customerPhone,
      city: customerCity,
      total: cart.reduce((sum, item) => sum + item.total, 0),
      orderNumber,
    });
    setCart([]);
    setCartOpen(false);
    setPage({ type: "confirmation" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [customerName, customerPhone, customerCity, cart]);

  /** Go back to home page from confirmation */
  const goHome = useCallback(() => {
    setPage({ type: "main" });
    setCustomerName("");
    setCustomerPhone("");
    setCustomerCity("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // ---- Cart Popup (shared across all pages) ----
  const cartPopup = (
    <CartPopup
      isOpen={cartOpen}
      onClose={closeCart}
      cart={cart}
      onUpdateQuantity={handleUpdateQuantity}
      onRemoveItem={handleRemoveItem}
      customerName={customerName}
      customerPhone={customerPhone}
      customerCity={customerCity}
      onOrderSuccess={handleOrderSuccess}
    />
  );

  // ---- Render based on current page ----

  // Confirmation Page
  if (page.type === "confirmation") {
    return (
      <>
        <ConfirmationPage orderData={orderData} onGoHome={goHome} />
        {cartPopup}
      </>
    );
  }

  // Category Page (dedicated full page for one category)
  if (page.type === "category") {
    return (
      <>
        <CategoryPage
          categoryId={page.categoryId}
          onAddToCart={handleAddToCart}
          onGoBack={goToMain}
          onCartOpen={openCart}
          cartCount={cartCount}
        />
        {cartPopup}
      </>
    );
  }

  // Main Page
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf8f0] via-white to-[#f5f0e0]">
      {/* Header */}
      <Header onCartOpen={openCart} cartCount={cartCount} />

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-l from-[#1a1a2e] via-[#16213e] to-[#0f3460] overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-40 h-40 bg-[#d1a300] rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-20 w-60 h-60 bg-amber-400 rounded-full blur-3xl" />
          <div className="absolute top-20 left-1/2 w-32 h-32 bg-yellow-300 rounded-full blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-12 md:py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-amber-300 text-sm font-bold px-4 py-2 rounded-full mb-6 border border-white/10">
            <span>✨</span>
            <span>أفضل المنتجات المنزلية بأسعار مناسبة</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-4 leading-tight">
            مرحباً بكم في{" "}
            <span className="bg-gradient-to-l from-[#d1a300] to-[#f0c040] bg-clip-text text-transparent">
              أواني الكريم
            </span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            اكتشفوا مجموعتنا المتنوعة من الأواني والمنتجات المنزلية بجودة عالية
            وأثمنة مناسبة
          </p>

          {/* Scroll indicator */}
          <div className="mt-10 animate-bounce">
            <span className="text-3xl opacity-50">⬇️</span>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <Categories
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onNavigateToCategory={navigateToCategory}
      />

      {/* Products Grid (filtered on main page) */}
      <ProductGrid
        selectedCategory={selectedCategory}
        onAddToCart={handleAddToCart}
      />

      {/* Customer Form */}
      <CustomerForm
        name={customerName}
        phone={customerPhone}
        city={customerCity}
        onNameChange={setCustomerName}
        onPhoneChange={setCustomerPhone}
        onCityChange={setCustomerCity}
      />

      {/* Footer */}
      <Footer />

      {/* Cart Popup Overlay */}
      {cartPopup}

      {/* Floating Cart Button (Mobile) */}
      <button
        onClick={openCart}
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
