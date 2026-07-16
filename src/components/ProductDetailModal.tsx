import React, { useState } from "react";
import { Product } from "../types";
import { useShowcase } from "../context/ShowcaseContext";
import { X, Heart, ShoppingBag, Send, ShieldCheck, RefreshCw, Star, Info, MessageCircle, HelpCircle } from "lucide-react";
import { motion } from "motion/react";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const { wishlist, toggleWishlist, addToCart } = useShowcase();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState({ transformOrigin: "center center" });
  const [isZoomed, setIsZoomed] = useState(false);
  const [purchaseQuantity, setPurchaseQuantity] = useState(1);

  const isWishlisted = wishlist.includes(product.id);

  const formatPriceINR = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const formatPriceUSD = (price: number) => {
    const usdPrice = price / 85;
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(usdPrice);
  };

  // Luxury mouse-tracked hover zoom calculations
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({ transformOrigin: `${x}% ${y}%` });
  };

  // Build WhatsApp enquiry string dynamically
  const buildWhatsAppLink = () => {
    const message = `Hello Svarna Fine Jewelry! I am extremely interested in purchasing or customising the following masterpiece:
👑 *${product.name}*
📌 *Code:* ${product.productCode}
💰 *Value:* ${formatPriceINR(product.price)}
✨ Please guide me on next steps for booking. Thank you.`;
    
    // Using demo WhatsApp business API endpoint
    return `https://wa.me/919999999999?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* 1. Backdrop overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#1A1A1A]/40 backdrop-blur-sm"
      />

      {/* 2. Detail Container Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 10 }}
        transition={{ type: "spring", damping: 30 }}
        className="relative bg-white w-full max-w-5xl rounded-none shadow-none overflow-hidden z-10 border border-gray-200 max-h-[90vh] flex flex-col md:flex-row"
      >
        
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white hover:bg-gray-50 rounded-none text-burgundy-950 border border-gray-200 hover:scale-105 transition-all shadow-none"
          aria-label="Close product view"
        >
          <X className="w-5 h-5" />
        </button>

        {/* LEFT COLUMN: HIGH-PERFORMANCE GALLERY */}
        <div className="w-full md:w-[50%] p-6 md:p-8 flex flex-col sm:flex-row gap-4 bg-white overflow-y-auto">
          
          {/* Vertical Thumbnail Selectors */}
          <div className="flex sm:flex-col flex-row gap-2.5 order-2 sm:order-1 overflow-x-auto sm:overflow-x-visible">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-14 h-14 sm:w-18 sm:h-18 rounded-none border overflow-hidden flex-shrink-0 transition-all ${
                  activeImageIndex === idx
                    ? "border-burgundy-900 ring-0 shadow-none scale-102"
                    : "border-gray-200 hover:border-gray-300 bg-gray-50"
                }`}
              >
                <img
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Main Zoom Display Frame */}
          <div className="flex-1 order-1 sm:order-2">
            <div
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => {
                setIsZoomed(false);
                setZoomStyle({ transformOrigin: "center center" });
              }}
              className="relative aspect-square w-full overflow-hidden bg-gray-50 border border-gray-100 rounded-none cursor-zoom-in"
            >
              <img
                src={product.images[activeImageIndex]}
                alt={product.name}
                referrerPolicy="no-referrer"
                style={zoomStyle}
                className={`w-full h-full object-cover transition-transform duration-300 ${
                  isZoomed ? "scale-175" : "scale-100"
                }`}
              />

              {/* Zoom Instruction Floating Tip */}
              <div className="absolute bottom-3 left-3 bg-burgundy-900/90 text-white font-sans text-[9px] uppercase tracking-widest px-2.5 py-1 rounded-none backdrop-blur-sm pointer-events-none select-none">
                Hover to Zoom Frame
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: LUXURY SPECS & ACTIONS */}
        <div className="w-full md:w-[50%] p-6 md:p-8 overflow-y-auto flex flex-col justify-between space-y-6">
          
          <div className="space-y-4">
            
            {/* Category & Status */}
            <div className="flex items-center justify-between gap-2">
              <span className="font-sans text-[10px] uppercase font-bold tracking-widest text-gold-600">
                {product.category}
              </span>
              <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 px-2.5 py-0.5 rounded-none text-burgundy-900 font-sans text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-gold-600 text-gold-600" />
                <span>{product.rating} ({product.reviewsCount} verified reviews)</span>
              </div>
            </div>

            {/* Title & Code */}
            <div>
              <h2 className="font-serif text-2xl font-light tracking-wide text-burgundy-900 leading-tight">
                {product.name}
              </h2>
              <p className="font-sans text-xs text-gray-400 mt-1">
                Ref Code: <span className="font-mono text-xs font-semibold text-burgundy-900">{product.productCode}</span>
              </p>
            </div>

            {/* Pricing Section */}
            <div className="p-4 bg-[#FDFBF7] border border-gray-200/85 rounded-none flex items-center justify-between">
              <div>
                <p className="font-sans text-[9px] text-gray-400 uppercase tracking-wider font-bold">Insured Market Price</p>
                <div className="flex items-baseline gap-2 mt-0.5">
                  <span className="font-serif text-2xl font-bold text-burgundy-900">
                    {formatPriceINR(product.price)}
                  </span>
                  <span className="font-sans text-xs text-gray-500 font-medium">
                    (Approx. {formatPriceUSD(product.price)})
                  </span>
                </div>
                <p className="font-sans text-[10px] text-emerald-800 font-semibold mt-1">
                  ✓ Price fully inclusive of GST, Hallmarking, and luxury packaging.
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
              {product.description}
            </p>

            {/* SPECIFICATION TABLE */}
            <div className="space-y-2">
              <h3 className="font-serif text-xs font-bold uppercase tracking-wider text-burgundy-900">
                Gem & Metal Specification
              </h3>
              <div className="border border-gray-200 rounded-none overflow-hidden">
                <table className="w-full text-left font-sans text-xs border-collapse">
                  <tbody>
                    <tr className="bg-white border-b border-gray-100">
                      <td className="p-2.5 font-semibold text-burgundy-900 w-1/3 border-r border-gray-150">Metal Shade</td>
                      <td className="p-2.5 text-gray-700">{product.metalType}</td>
                    </tr>
                    <tr className="bg-gray-50/30 border-b border-gray-100">
                      <td className="p-2.5 font-semibold text-burgundy-900 border-r border-gray-150">Gold Purity</td>
                      <td className="p-2.5 text-gray-700">{product.purity}</td>
                    </tr>
                    <tr className="bg-white border-b border-gray-100">
                      <td className="p-2.5 font-semibold text-burgundy-900 border-r border-gray-150">Approx Weight</td>
                      <td className="p-2.5 text-gray-700">{product.weight}</td>
                    </tr>
                    <tr className="bg-gray-50/30">
                      <td className="p-2.5 font-semibold text-burgundy-900 border-r border-gray-150">Certification</td>
                      <td className="p-2.5 text-gray-700 font-medium flex items-center gap-1.5 text-emerald-900">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-800" />
                        {product.certification}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>

          {/* SIMULATED PURCHASE / WHATSAPP ACTION BUTTONS */}
          <div className="space-y-3 pt-4 border-t border-gray-100">
            
            <div className="flex gap-3">
              
              {/* Quantity Select */}
              <div className="flex items-center border border-gray-200 rounded-none bg-white">
                <button
                  onClick={() => setPurchaseQuantity(q => Math.max(1, q - 1))}
                  className="px-3 py-2 text-burgundy-900 font-bold hover:bg-gray-50 rounded-none"
                >
                  -
                </button>
                <span className="px-4 font-sans text-xs font-semibold text-burgundy-900">
                  {purchaseQuantity}
                </span>
                <button
                  onClick={() => setPurchaseQuantity(q => q + 1)}
                  className="px-3 py-2 text-burgundy-900 font-bold hover:bg-gray-50 rounded-none"
                >
                  +
                </button>
              </div>

              {/* Add to Bag */}
              <button
                onClick={() => {
                  addToCart(product, purchaseQuantity);
                  onClose();
                }}
                className="flex-1 bg-burgundy-900 text-white hover:bg-burgundy-800 px-6 py-3 text-xs uppercase tracking-widest font-semibold transition-all rounded-none shadow-none flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4 text-gold-600" />
                <span>Simulate Bag Add</span>
              </button>
              
              {/* Wishlist Heart */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className="p-3 bg-white border border-gray-200 hover:border-gray-300 text-burgundy-900 rounded-none hover:scale-105 transition-all flex items-center justify-center"
                aria-label="Toggle Wishlist"
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? "fill-burgundy-600 text-burgundy-600" : ""}`} />
              </button>

            </div>

            {/* Whatsapp Enquiry Button */}
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-800 text-white hover:bg-emerald-900 py-3 rounded-none text-center text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-none"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>Enquire on WhatsApp</span>
            </a>

            {/* Shipping & exchange guarantee banner inside spec */}
            <div className="flex justify-between text-[10px] text-gray-400 font-sans pt-2 uppercase tracking-wide">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-gold-600" />
                Insured Delivery
              </span>
              <span className="flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5 text-gold-600" />
                Lifetime Exchange
              </span>
              <span className="flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5 text-gold-600" />
                Expert Support
              </span>
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
};
