// ============================================
// Cart Popup Component
// Overlay modal showing cart contents
// ============================================

import { useState } from "react";
import type { CartItem } from "../utils/cart";
import { getCartTotal } from "../utils/cart";
import { sendOrderEmail } from "../utils/email";
import { clearCart } from "../utils/cart";

interface CartPopupProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, qty: number) => void;
  onRemoveItem: (id: string) => void;
  customerName: string;
  customerPhone: string;
  customerCity: string;
  onOrderSuccess: () => void;
}

export function CartPopup({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  customerName,
  customerPhone,
  customerCity,
  onOrderSuccess,
}: CartPopupProps) {
  const [sending, setSending] = useState(false);
  const totalPrice = getCartTotal(cart);

  // Validate customer info and confirm order
  const confirmOrder = async () => {
    // Validate inputs
    if (!customerName.trim()) {
      alert("المرجو إدخال الاسم الكامل");
      return;
    }
    if (!customerPhone.trim()) {
      alert("المرجو إدخال رقم الهاتف");
      return;
    }
    if (!customerCity) {
      alert("المرجو اختيار المدينة");
      return;
    }
    if (cart.length === 0) {
      alert("السلة فارغة! أضف منتجات أولاً");
      return;
    }

    setSending(true);

    try {
      // Send email via EmailJS
      await sendOrderEmail({
        clientName: customerName,
        clientContact: customerPhone,
        clientCity: customerCity,
        cartItems: cart,
        totalPrice,
      });

      // Clear cart and redirect to confirmation
      clearCart();
      onOrderSuccess();
    } catch {
      alert("وقع خطأ أثناء الإرسال");
    } finally {
      setSending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden animate-[slideUp_0.3s_ease-out]">
        {/* Header */}
        <div className="bg-gradient-to-l from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-5 flex items-center justify-between">
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <span className="text-2xl">🛒</span>
            <span>سلة المشتريات</span>
          </h2>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all duration-200 text-lg font-bold"
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🛒</div>
              <p className="text-gray-400 text-lg font-bold">السلة فارغة</p>
              <p className="text-gray-300 text-sm mt-1">أضف منتجات من المتجر</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="bg-gray-50 rounded-2xl p-4 flex gap-3 items-start border border-gray-100 hover:border-amber-200 transition-colors"
              >
                {/* Item Image */}
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-amber-50">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                </div>

                {/* Item Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-gray-800 text-sm leading-tight truncate">
                    {item.name}
                  </h4>
                  <p className="text-[#d1a300] font-bold text-sm mt-1">
                    {item.price} درهم
                  </p>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 rounded-lg bg-gray-200 hover:bg-red-100 hover:text-red-600 flex items-center justify-center text-sm font-bold transition-colors"
                    >
                      −
                    </button>
                    <span className="w-8 text-center font-bold text-gray-700 text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-gray-200 hover:bg-green-100 hover:text-green-600 flex items-center justify-center text-sm font-bold transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Item Total & Remove */}
                <div className="flex flex-col items-end gap-2">
                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="text-gray-300 hover:text-red-500 transition-colors text-lg"
                  >
                    🗑️
                  </button>
                  <span className="font-black text-gray-800 text-sm whitespace-nowrap">
                    {item.total} درهم
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with Total & Confirm */}
        {cart.length > 0 && (
          <div className="border-t border-gray-100 p-5 bg-gray-50 space-y-4">
            {/* Total */}
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-gray-600">المجموع الكلي:</span>
              <span className="text-2xl font-black text-[#d1a300]">
                {totalPrice} درهم
              </span>
            </div>

            {/* Confirm Order Button */}
            <button
              onClick={confirmOrder}
              disabled={sending}
              className={`w-full py-4 rounded-xl font-black text-lg transition-all duration-300 flex items-center justify-center gap-2 ${
                sending
                  ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                  : "bg-gradient-to-br from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg shadow-green-200 hover:shadow-green-300 active:scale-95"
              }`}
            >
              {sending ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  <span>جاري الإرسال...</span>
                </>
              ) : (
                <>
                  <span>تأكيد الطلب</span>
                  <span>✅</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
