import React, { useState } from "react";
import { Product } from "../types";
import { useShowcase } from "../context/ShowcaseContext";
import { ProductDetailModal } from "../components/ProductDetailModal";
import { ChevronLeft, ShoppingBag, Heart, ShieldCheck, RefreshCw, Star } from "lucide-react";

export const ProductDetail: React.FC = () => {
  const { selectedProduct, setSelectedProduct, activeTab, setActiveTab } = useShowcase();

  if (!selectedProduct) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center space-y-6">
        <h2 className="font-serif text-xl font-bold text-burgundy-950">No Product Selected</h2>
        <p className="font-sans text-xs text-gray-500">Please select an item from our catalog to view detailed specifications.</p>
        <button
          onClick={() => setActiveTab("catalog")}
          className="px-6 py-2 bg-burgundy-900 text-gold-50 hover:bg-burgundy-800 text-xs font-bold uppercase tracking-widest transition-all rounded"
        >
          Go to Catalog
        </button>
      </div>
    );
  }

  // Uses our highly polished ProductDetailModal content rendered directly inline as a full page layout
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <button
        onClick={() => setActiveTab("catalog")}
        className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-burgundy-900 hover:text-gold-700 transition-colors"
      >
        <ChevronLeft className="w-4 h-4" />
        <span>Back to Exhibition</span>
      </button>

      {/* Render the core specifications detail modal overlay logic as a standalone interactive card */}
      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
};
