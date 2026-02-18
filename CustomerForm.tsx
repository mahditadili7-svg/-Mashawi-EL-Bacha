// ============================================
// Customer Form Component
// Collects customer information for orders
// Includes a visual city layout with regions
// ============================================

import { useState } from "react";
import { cities } from "../data/products";

interface CustomerFormProps {
  name: string;
  phone: string;
  city: string;
  onNameChange: (val: string) => void;
  onPhoneChange: (val: string) => void;
  onCityChange: (val: string) => void;
}

// Group cities by region for a nice layout
const cityRegions = [
  {
    region: "المنطقة الشمالية",
    icon: "🏔️",
    cities: [
      "طنجة",
      "تطوان",
      "شفشاون",
      "العرائش",
      "القصر الكبير",
      "الحسيمة",
      "الناظور",
      "أصيلة",
      "مارتيل",
      "المضيق",
      "الفنيدق",
      "وزان",
    ],
  },
  {
    region: "المنطقة الوسطى",
    icon: "🏙️",
    cities: [
      "الدار البيضاء",
      "الرباط",
      "سلا",
      "تمارة",
      "المحمدية",
      "القنيطرة",
      "الخميسات",
      "تيفلت",
      "بنسليمان",
      "برشيد",
      "سطات",
      "الجديدة",
    ],
  },
  {
    region: "منطقة فاس - مكناس",
    icon: "🕌",
    cities: [
      "فاس",
      "مكناس",
      "صفرو",
      "تازة",
      "الحاجب",
      "إفران",
      "أزرو",
      "بولمان",
      "تاونات",
      "ميسور",
    ],
  },
  {
    region: "المنطقة الشرقية",
    icon: "🌄",
    cities: [
      "وجدة",
      "بركان",
      "أحفير",
      "تاوريرت",
      "جرسيف",
      "جرادة",
      "فكيك",
      "سلوان",
      "الدريوش",
    ],
  },
  {
    region: "منطقة مراكش - الجنوب",
    icon: "🌴",
    cities: [
      "مراكش",
      "أكادير",
      "آسفي",
      "الصويرة",
      "بني ملال",
      "خريبكة",
      "خنيفرة",
      "قلعة السراغنة",
      "دمنات",
      "اليوسفية",
      "ابن جرير",
      "الشماعية",
    ],
  },
  {
    region: "منطقة سوس - الأطلس",
    icon: "⛰️",
    cities: [
      "آيت ملول",
      "إنزكان",
      "تارودانت",
      "تيزنيت",
      "أولاد تايمة",
      "واد زم",
      "الفقيه بن صالح",
      "سيدي بنور",
      "أزمور",
      "سيدي سليمان",
      "سيدي قاسم",
    ],
  },
  {
    region: "المنطقة الصحراوية",
    icon: "🏜️",
    cities: [
      "العيون",
      "الداخلة",
      "الراشيدية",
      "ورزازات",
      "تنغير",
      "زاكورة",
      "كلميم",
      "طانطان",
      "طاطا",
      "ميدلت",
      "بوجدور",
      "السمارة",
      "تاغزوت",
    ],
  },
];

export function CustomerForm({
  name,
  phone,
  city,
  onNameChange,
  onPhoneChange,
  onCityChange,
}: CustomerFormProps) {
  const [showCityPicker, setShowCityPicker] = useState(false);
  const [citySearch, setCitySearch] = useState("");

  // Filter cities based on search
  const filteredRegions = cityRegions
    .map((region) => ({
      ...region,
      cities: region.cities.filter((c) =>
        c.includes(citySearch)
      ),
    }))
    .filter((region) => region.cities.length > 0);

  const handleCitySelect = (selectedCity: string) => {
    onCityChange(selectedCity);
    setShowCityPicker(false);
    setCitySearch("");
  };

  return (
    <section className="py-8 md:py-12 bg-gradient-to-br from-[#faf8f0] to-[#f5f0e0]">
      <div className="mx-auto max-w-4xl px-4">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-amber-100">
          <h2 className="text-xl md:text-2xl font-black text-gray-800 mb-6 text-center flex items-center justify-center gap-2">
            <span className="text-2xl">📋</span>
            <span>معلومات الزبون</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">
                <span className="ml-1">👤</span>
                الاسم الكامل
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => onNameChange(e.target.value)}
                placeholder="أدخل اسمك الكامل..."
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#d1a300] focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300 text-gray-700 placeholder-gray-400 bg-gray-50 focus:bg-white"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-bold text-gray-600 mb-2">
                <span className="ml-1">📱</span>
                رقم الهاتف
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => onPhoneChange(e.target.value)}
                placeholder="06XXXXXXXX"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#d1a300] focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300 text-gray-700 placeholder-gray-400 bg-gray-50 focus:bg-white"
                dir="ltr"
              />
            </div>

            {/* City Select - Dropdown */}
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-600 mb-2">
                <span className="ml-1">📍</span>
                المدينة
              </label>
              <div className="flex gap-3">
                <select
                  value={city}
                  onChange={(e) => onCityChange(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#d1a300] focus:ring-4 focus:ring-amber-100 outline-none transition-all duration-300 text-gray-700 bg-gray-50 focus:bg-white appearance-none cursor-pointer"
                >
                  <option value="">اختر المدينة...</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                {/* Button to open visual city picker */}
                <button
                  type="button"
                  onClick={() => setShowCityPicker(!showCityPicker)}
                  className="px-4 py-3 bg-gradient-to-br from-[#d1a300] to-[#8B6914] text-white rounded-xl font-bold text-sm hover:shadow-lg transition-all duration-300 active:scale-95 whitespace-nowrap flex items-center gap-2"
                >
                  <span>🗺️</span>
                  <span className="hidden sm:inline">خريطة المدن</span>
                </button>
              </div>

              {/* Selected City Display */}
              {city && (
                <div className="mt-3 inline-flex items-center gap-2 bg-amber-50 border border-amber-200 text-amber-800 px-4 py-2 rounded-xl text-sm font-bold">
                  <span>📍</span>
                  <span>المدينة المختارة: {city}</span>
                  <button
                    onClick={() => onCityChange("")}
                    className="mr-2 w-5 h-5 rounded-full bg-amber-200 hover:bg-amber-300 flex items-center justify-center text-xs text-amber-700 transition-colors"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Visual City Picker Modal */}
        {showCityPicker && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-sm"
              onClick={() => {
                setShowCityPicker(false);
                setCitySearch("");
              }}
            />

            {/* Modal */}
            <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[85vh] flex flex-col overflow-hidden animate-[slideUp_0.3s_ease-out]">
              {/* Header */}
              <div className="bg-gradient-to-l from-[#1a1a2e] via-[#16213e] to-[#0f3460] p-5 flex items-center justify-between">
                <h3 className="text-lg font-black text-white flex items-center gap-2">
                  <span className="text-2xl">🗺️</span>
                  <span>اختر مدينتك</span>
                </h3>
                <button
                  onClick={() => {
                    setShowCityPicker(false);
                    setCitySearch("");
                  }}
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-all duration-200 text-lg font-bold"
                >
                  ✕
                </button>
              </div>

              {/* Search Bar */}
              <div className="p-4 border-b border-gray-100">
                <input
                  type="text"
                  value={citySearch}
                  onChange={(e) => setCitySearch(e.target.value)}
                  placeholder="🔍 ابحث عن مدينتك..."
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-[#d1a300] focus:ring-4 focus:ring-amber-100 outline-none transition-all text-gray-700 placeholder-gray-400 bg-gray-50 focus:bg-white"
                />
              </div>

              {/* Cities by Region */}
              <div className="flex-1 overflow-y-auto p-4 space-y-5">
                {filteredRegions.map((region) => (
                  <div key={region.region}>
                    {/* Region Header */}
                    <div className="flex items-center gap-2 mb-3 sticky top-0 bg-white/95 backdrop-blur-sm py-2 z-10">
                      <span className="text-xl">{region.icon}</span>
                      <h4 className="font-black text-gray-700 text-sm">
                        {region.region}
                      </h4>
                      <div className="flex-1 h-px bg-gray-200" />
                      <span className="text-xs text-gray-400">
                        {region.cities.length} مدن
                      </span>
                    </div>

                    {/* City Buttons Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
                      {region.cities.map((c) => (
                        <button
                          key={c}
                          onClick={() => handleCitySelect(c)}
                          className={`px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95 ${
                            city === c
                              ? "bg-gradient-to-br from-[#d1a300] to-[#8B6914] text-white shadow-lg shadow-amber-200"
                              : "bg-gray-50 text-gray-600 hover:bg-amber-50 hover:text-amber-700 border border-gray-100 hover:border-amber-200"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {filteredRegions.length === 0 && (
                  <div className="text-center py-10">
                    <div className="text-4xl mb-3">🔍</div>
                    <p className="text-gray-400 font-bold">
                      لم يتم العثور على مدينة "{citySearch}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
