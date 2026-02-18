// ============================================
// Confirmation Page Component
// Shown after successful order submission
// ============================================

interface ConfirmationPageProps {
  orderData: {
    name: string;
    phone: string;
    city: string;
    total: number;
    orderNumber: string;
  };
  onGoHome: () => void;
}

export function ConfirmationPage({ orderData, onGoHome }: ConfirmationPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f6f0] via-white to-[#f0ebe0] flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Success Animation */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-2xl shadow-green-300/50 mb-6 animate-[bounceIn_0.6s_ease-out]">
            <span className="text-5xl">✔️</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black text-gray-800 mb-3">
            تم تأكيد طلبك بنجاح
          </h1>
          <p className="text-gray-500 text-lg leading-relaxed">
            شكراً على الثقة ديالكم
            <br />
            توصلنا بالطلب وغادي نتواصل معاكم فـ أقرب وقت.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-green-100 mb-6">
          <h2 className="text-lg font-black text-gray-700 mb-5 flex items-center gap-2 border-b border-gray-100 pb-3">
            <span className="text-xl">📦</span>
            <span>تفاصيل الطلب</span>
          </h2>

          <div className="space-y-4">
            {/* Order Number */}
            <div className="flex items-center justify-between py-2 border-b border-dashed border-gray-100">
              <span className="text-gray-500 font-medium">رقم الطلب</span>
              <span className="font-black text-[#d1a300] text-lg" dir="ltr">
                #{orderData.orderNumber}
              </span>
            </div>

            {/* Name */}
            <div className="flex items-center justify-between py-2 border-b border-dashed border-gray-100">
              <span className="text-gray-500 font-medium">الاسم</span>
              <span className="font-bold text-gray-800">{orderData.name}</span>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-between py-2 border-b border-dashed border-gray-100">
              <span className="text-gray-500 font-medium">الهاتف</span>
              <span className="font-bold text-gray-800" dir="ltr">
                {orderData.phone}
              </span>
            </div>

            {/* City */}
            <div className="flex items-center justify-between py-2 border-b border-dashed border-gray-100">
              <span className="text-gray-500 font-medium">العنوان</span>
              <span className="font-bold text-gray-800">{orderData.city}</span>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between py-3 bg-gradient-to-l from-amber-50 to-amber-100/50 rounded-xl px-4 mt-2">
              <span className="text-gray-600 font-bold text-lg">المجموع</span>
              <span className="font-black text-[#d1a300] text-2xl">
                {orderData.total} درهم
              </span>
            </div>
          </div>
        </div>

        {/* Back to Home Button */}
        <button
          onClick={onGoHome}
          className="w-full py-4 bg-gradient-to-br from-[#d1a300] to-[#8B6914] text-white rounded-2xl font-black text-lg hover:from-[#e0b020] hover:to-[#d1a300] transition-all duration-300 shadow-lg shadow-amber-300/30 hover:shadow-amber-300/50 active:scale-95 flex items-center justify-center gap-2"
        >
          <span>🏠</span>
          <span>الرجوع للصفحة الرئيسية</span>
        </button>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-6">
          أواني الكريم © {new Date().getFullYear()} - جميع الحقوق محفوظة
        </p>
      </div>
    </div>
  );
}
