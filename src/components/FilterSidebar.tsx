import React from "react";
import { X, RotateCcw, SlidersHorizontal, Check } from "lucide-react";

interface FilterSidebarProps {
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  selectedMetal: string;
  setSelectedMetal: (metal: string) => void;
  maxPrice: number;
  setMaxPrice: (price: number) => void;
  sortBy: string;
  setSortBy: (sortBy: string) => void;
  resetAll: () => void;
  isMobileFilterOpen?: boolean;
  setIsMobileFilterOpen?: (open: boolean) => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedMetal,
  setSelectedMetal,
  maxPrice,
  setMaxPrice,
  sortBy,
  setSortBy,
  resetAll,
  isMobileFilterOpen = false,
  setIsMobileFilterOpen
}) => {
  const categories = ["All", "Rings", "Necklaces", "Bangles", "Earrings"];
  const metals = ["All", "Yellow Gold", "White Gold", "Rose Gold", "Antique Gold"];
  
  const formatPriceINR = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const Content = () => (
    <div className="space-y-8">
      {/* HEADER WITH RESET */}
      <div className="flex items-center justify-between pb-4 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-burgundy-900" />
          <h3 className="font-serif text-sm font-medium text-burgundy-900 uppercase tracking-wider">
            Refine Search
          </h3>
        </div>
        <button
          onClick={resetAll}
          className="flex items-center gap-1.5 text-[11px] text-gold-600 hover:text-burgundy-900 font-semibold uppercase tracking-wider transition-colors"
          title="Reset all filters"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* SORT BY */}
      <div>
        <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-burgundy-900 mb-3">
          Sort Masterpieces
        </h4>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="w-full bg-white border border-gray-200 rounded-none px-3 py-2 text-xs text-burgundy-900 focus:outline-none focus:border-gold-600 font-medium"
        >
          <option value="featured">Royal Showcase (Featured)</option>
          <option value="price-low">Value: Low to High</option>
          <option value="price-high">Value: High to Low</option>
          <option value="rating">Esteemed Reviews</option>
        </select>
      </div>

      {/* CATEGORY SELECTOR */}
      <div>
        <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-burgundy-900 mb-3">
          Jewelry Category
        </h4>
        <div className="space-y-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-none text-xs transition-all ${
                selectedCategory === cat
                  ? "bg-burgundy-900 text-white font-semibold"
                  : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-100 hover:border-gray-200"
              }`}
            >
              <span>{cat === "All" ? "All Masterpieces" : cat}</span>
              {selectedCategory === cat && <Check className="w-3.5 h-3.5 text-gold-600" />}
            </button>
          ))}
        </div>
      </div>

      {/* METAL SHADE */}
      <div>
        <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-burgundy-900 mb-3">
          Metal Type
        </h4>
        <div className="space-y-1">
          {metals.map((metal) => (
            <button
              key={metal}
              onClick={() => setSelectedMetal(metal)}
              className={`w-full flex items-center justify-between text-left px-3 py-2 rounded-none text-xs transition-all ${
                selectedMetal === metal
                  ? "bg-burgundy-900 text-white font-semibold"
                  : "bg-white hover:bg-gray-50 text-gray-700 border border-gray-100 hover:border-gray-200"
              }`}
            >
              <span>{metal === "All" ? "All Metals" : metal}</span>
              {selectedMetal === metal && <Check className="w-3.5 h-3.5 text-gold-600" />}
            </button>
          ))}
        </div>
      </div>

      {/* PRICE RANGE SLIDER */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-sans text-[10px] font-bold uppercase tracking-widest text-burgundy-900">
            Maximum Budget
          </h4>
          <span className="font-serif text-xs font-bold text-burgundy-900">
            {formatPriceINR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min="100000"
          max="800000"
          step="25000"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-burgundy-900 h-[3px] bg-gray-200 rounded-none cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-gray-400 font-sans mt-2">
          <span>₹1,00,000</span>
          <span>₹8,00,000+</span>
        </div>
      </div>

      {/* COMPLIMENTARY ADVICE */}
      <div className="p-4 bg-gray-50 border border-gray-150 rounded-none">
        <h5 className="font-serif text-xs font-semibold text-burgundy-900 uppercase tracking-wider mb-1">
          Custom Handcrafting
        </h5>
        <p className="font-sans text-[11px] text-gray-500 leading-normal font-light">
          Can't find your precise dimensions or design? Connect with our master-karigars to commission a completely personalized bespoke piece.
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* DESKTOP SIDEBAR */}
      <aside className="hidden lg:block w-72 flex-shrink-0 bg-white border border-gray-200 p-6 rounded-none h-fit sticky top-24">
        <Content />
      </aside>

      {/* MOBILE DRAWER */}
      {isMobileFilterOpen && setIsMobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileFilterOpen(false)}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
          />

          {/* Panel */}
          <div className="relative w-80 max-w-full bg-[#FDFBF7] h-full p-6 shadow-none flex flex-col overflow-y-auto border-r border-gray-200 z-50 animate-slide-in-left rounded-none">
            <button
              onClick={() => setIsMobileFilterOpen(false)}
              className="absolute top-4 right-4 p-1.5 bg-gray-100 hover:bg-gray-200 text-burgundy-900 rounded-none transition-colors"
              aria-label="Close filters"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="pt-6">
              <Content />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
