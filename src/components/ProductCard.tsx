import React, { useState } from "react";
import { Product } from "../types";
import { useShowcase } from "../context/ShowcaseContext";
import { Heart, Eye, ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist, addToCart, setSelectedProduct } = useShowcase();
  const [isHovered, setIsHovered] = useState(false);

  const isWishlisted = wishlist.includes(product.id);

  const formatPriceINR = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatPriceUSD = (price: number) => {
    // 1 USD = approx 85 INR
    const usdPrice = price / 85;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(usdPrice);
  };

  // Select appropriate active image based on hover state
  const displayedImage = isHovered && product.images[1] ? product.images[1] : product.images[0];

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative flex flex-col bg-white border border-gray-200/60 hover:border-gold-600/40 rounded-none shadow-none transition-all duration-500 overflow-hidden"
    >
      {/* Product Image & Badges & Actions Overlay */}
      <div className="relative aspect-square w-full overflow-hidden bg-gray-50">
        
        {/* Main image with clean fade transitions */}
        <motion.img
          key={displayedImage}
          initial={{ opacity: 0.9, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          src={displayedImage}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-700"
        />

        {/* Wishlist toggle icon */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 z-10 p-2 rounded-none bg-white shadow-none hover:bg-[#FDFBF7] text-burgundy-900 transition-all border border-gray-200/80"
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart
            className={`w-3.5 h-3.5 transition-all duration-300 ${
              isWishlisted ? "fill-burgundy-600 text-burgundy-600" : "text-burgundy-900"
            }`}
          />
        </button>

        {/* Collection details Badge (e.g., In Stock vs Made to Order) */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1">
          {product.isFeatured && (
            <span className="bg-gold-600 text-white font-sans text-[8px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-none shadow-none">
              Featured
            </span>
          )}
          <span className={`font-sans text-[8px] uppercase tracking-widest font-semibold px-2 py-0.5 rounded-none shadow-none ${
            product.stockStatus === "In Stock" 
              ? "bg-[#5B0612] text-white" 
              : "bg-gray-100 text-gray-600 border border-gray-200"
          }`}>
            {product.stockStatus}
          </span>
        </div>

        {/* Hover Controls: Quick View and Quick Add */}
        <div className="absolute inset-0 bg-burgundy-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => setSelectedProduct(product)}
            className="px-4 py-2 bg-white hover:bg-[#FDFBF7] text-burgundy-900 text-xs font-semibold uppercase letter-spacing-wide rounded-none shadow-none border border-gray-200/80 transition-transform duration-300 flex items-center justify-center"
            title="Quick View Details"
          >
            Quick View
          </button>
        </div>
      </div>

      {/* Info Panel */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-white">
        
        {/* Rating & Metal Purity */}
        <div className="flex items-center justify-between">
          <span className="font-sans text-[9px] uppercase font-bold tracking-widest text-gold-600">
            {product.metalType}
          </span>
          <div className="flex items-center gap-1 bg-gray-50 px-1.5 py-0.5 rounded-none text-gold-600 font-sans text-[10px] font-semibold border border-gray-100">
            <Star className="w-3 h-3 fill-gold-600 text-gold-600" />
            <span>{product.rating}</span>
          </div>
        </div>

        {/* Title */}
        <div>
          <h3 className="font-serif text-sm font-medium tracking-wide text-burgundy-900 group-hover:text-gold-600 transition-colors line-clamp-1">
            {product.name}
          </h3>
          <p className="font-sans text-[11px] text-gray-400 mt-1 line-clamp-2 leading-relaxed font-light">
            {product.description}
          </p>
        </div>

        {/* Pricing Column & Action Link */}
        <div className="pt-3 border-t border-gray-100 flex items-end justify-between gap-2">
          <div className="flex flex-col">
            <span className="font-serif text-sm font-bold text-burgundy-900">
              {formatPriceINR(product.price)}
            </span>
            <span className="font-sans text-[9px] text-gray-400 mt-0.5">
              Approx. {formatPriceUSD(product.price)}
            </span>
          </div>

          <button
            onClick={() => setSelectedProduct(product)}
            className="text-[9px] uppercase tracking-widest font-bold text-gold-600 hover:text-burgundy-900 transition-all flex items-center gap-1"
          >
            Details <ArrowRight className="w-3 h-3" />
          </button>
        </div>

      </div>
    </div>
  );
};
