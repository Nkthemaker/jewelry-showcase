import React, { useState } from "react";
import { useShowcase } from "../context/ShowcaseContext";
import { Search, Heart, ShoppingBag, X, Plus, Minus, Trash2, Menu, Sparkles, PhoneCall } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Navbar: React.FC = () => {
  const {
    activeTab,
    setActiveTab,
    wishlist,
    cart,
    removeFromCart,
    updateCartQuantity,
    searchQuery,
    setSearchQuery,
    isCartOpen,
    setIsCartOpen,
    setSelectedProduct,
    clearCart
  } = useShowcase();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);

  const tickers = [
    "✨ Free Insured Delivery across India | Lifetime Exchange Policy",
    "📞 Schedule a Private Virtual Video Consultation with our Experts",
    "👑 Festive Offer: Complimentary Antique Gold Coin with purchases above ₹3,00,000"
  ];

  // Auto-rotate promotional messages
  React.useEffect(() => {
    const interval = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % tickers.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const totalCartItems = cart.reduce((total, item) => total + item.quantity, 0);
  const cartSubtotal = cart.reduce((total, item) => total + item.product.price * item.quantity, 0);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab("catalog");
  };

  const handleLogoClick = () => {
    setSearchQuery("");
    setActiveTab("home");
    setSelectedProduct(null);
  };

  return (
    <>
      {/* 1. TOP PROMO BANNER TICKER */}
      <div className="bg-burgundy-900 text-white text-[10px] uppercase font-semibold letter-spacing-wide py-2 px-4 transition-all duration-500 overflow-hidden text-center select-none border-b border-gold-600/10">
        <div className="flex items-center justify-center gap-2">
          <span>Free Insured Shipping Across India • 15 Day Easy Returns • Lifetime Exchange</span>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <header className="sticky top-0 z-40 glass-panel border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20 gap-4">
            
            {/* Mobile Menu Icon */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 -ml-2 text-burgundy-900 md:hidden hover:text-gold-600 transition-colors"
              aria-label="Toggle mobile menu"
            >
              <Menu className="w-6 h-6" />
            </button>

            {/* Brand Logo & Name */}
            <div 
              onClick={handleLogoClick}
              className="flex items-center cursor-pointer select-none group"
            >
              <div className="flex flex-col">
                <span className="font-serif text-3xl italic font-bold tracking-tighter text-burgundy-900">
                  SVARNA
                </span>
                <span className="text-[8px] uppercase tracking-[0.4em] font-sans font-bold text-gold-600 leading-none mt-0.5">
                  THE GOLDEN LEGACY
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => { setSearchQuery(""); setActiveTab("home"); }}
                className={`font-sans text-[11px] uppercase letter-spacing-wide font-medium hover:text-gold-600 transition-colors pb-1 ${
                  activeTab === "home" && !searchQuery ? "text-burgundy-900 border-b border-burgundy-900 font-semibold" : "text-gray-500"
                }`}
              >
                The Estate
              </button>
              <button
                onClick={() => { setSearchQuery(""); setActiveTab("catalog"); }}
                className={`font-sans text-[11px] uppercase letter-spacing-wide font-medium hover:text-gold-600 transition-colors pb-1 ${
                  activeTab === "catalog" ? "text-burgundy-900 border-b border-burgundy-900 font-semibold" : "text-gray-500"
                }`}
              >
                Exquisite Catalog
              </button>
            </nav>

            {/* Search Bar, Wishlist & Bag triggers */}
            <div className="flex items-center space-x-3 sm:space-x-5 flex-1 max-w-xs md:max-w-sm justify-end">
              
              {/* Dynamic Search Input Form */}
              <form onSubmit={handleSearchSubmit} className="relative hidden sm:block w-full max-w-[180px] md:max-w-[220px]">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activeTab !== "catalog") setActiveTab("catalog");
                  }}
                  placeholder="Search collections..."
                  className="w-full bg-gold-100/50 border border-gold-600/20 focus:border-gold-600/60 rounded-full py-1.5 pl-4 pr-9 text-xs placeholder-gray-500 text-burgundy-950 focus:outline-none transition-all"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-burgundy-900 hover:text-gold-600 transition-colors">
                  <Search className="w-3.5 h-3.5" />
                </button>
              </form>

              {/* Wishlist Button */}
              <button
                onClick={() => {
                  setSearchQuery("wishlist");
                  setActiveTab("catalog");
                }}
                className="relative p-2 text-burgundy-900 hover:text-gold-600 transition-colors group"
                aria-label="Wishlist"
              >
                <Heart className={`w-5.5 h-5.5 ${wishlist.length > 0 ? "fill-burgundy-600 text-burgundy-600" : ""}`} />
                {wishlist.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-burgundy-600 text-white font-sans text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {wishlist.length}
                  </span>
                )}
              </button>

              {/* Shopping Cart Button */}
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-burgundy-900 hover:text-gold-600 transition-colors group"
                aria-label="Shopping Bag"
              >
                <ShoppingBag className="w-5.5 h-5.5" />
                {totalCartItems > 0 && (
                  <span className="absolute top-1.5 right-1.5 bg-gold-600 text-burgundy-950 font-sans text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-bounce">
                    {totalCartItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-gold-50 border-b border-gold-600/10 px-4 py-4 space-y-3"
            >
              <form onSubmit={handleSearchSubmit} className="relative w-full mb-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    if (activeTab !== "catalog") setActiveTab("catalog");
                  }}
                  placeholder="Search masterpieces..."
                  className="w-full bg-white border border-gold-600/20 rounded-full py-2 pl-4 pr-10 text-xs text-burgundy-950 focus:outline-none"
                />
                <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-burgundy-900">
                  <Search className="w-4 h-4" />
                </button>
              </form>

              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab("home");
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 font-sans text-sm font-semibold text-burgundy-900 uppercase tracking-widest border-b border-gold-600/5"
              >
                The Estate Home
              </button>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab("catalog");
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 font-sans text-sm font-semibold text-burgundy-900 uppercase tracking-widest border-b border-gold-600/5"
              >
                Explore Catalog
              </button>
              <button
                onClick={() => {
                  setSearchQuery("wishlist");
                  setActiveTab("catalog");
                  setMobileMenuOpen(false);
                }}
                className="block w-full text-left py-2 font-sans text-sm font-semibold text-burgundy-900 uppercase tracking-widest"
              >
                My Wishlist ({wishlist.length})
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 3. SIMULATED CHECKOUT DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-gold-50 shadow-2xl z-50 flex flex-col border-l border-gold-600/20"
            >
              {/* Header */}
              <div className="p-6 bg-burgundy-900 text-gold-50 flex items-center justify-between border-b border-gold-600/20">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-gold-500" />
                  <span className="font-serif text-lg tracking-widest font-semibold">YOUR BAG ({totalCartItems})</span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1 hover:bg-burgundy-800 rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-gold-200" />
                </button>
              </div>

              {/* Cart Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-gold-100 flex items-center justify-center">
                      <ShoppingBag className="w-8 h-8 text-gold-600" />
                    </div>
                    <h3 className="font-serif text-lg font-medium text-burgundy-950">Your Bag is Empty</h3>
                    <p className="font-sans text-xs text-gray-500 max-w-[240px]">
                      Discover elegant rings, heritage necklaces, and bespoke bangles to build your royal collection.
                    </p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        setActiveTab("catalog");
                      }}
                      className="px-6 py-2 bg-burgundy-900 text-gold-50 hover:bg-burgundy-800 text-xs font-semibold uppercase tracking-widest transition-all rounded"
                    >
                      Browse Masterpieces
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-start gap-4 pb-4 border-b border-gold-600/10 group"
                    >
                      {/* Product Thumbnail */}
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        referrerPolicy="no-referrer"
                        className="w-20 h-20 object-cover rounded border border-gold-600/10 flex-shrink-0 bg-white"
                      />

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-medium text-burgundy-950 truncate">
                          {item.product.name}
                        </h4>
                        <p className="font-sans text-[11px] text-gray-500 mt-0.5">
                          {item.product.metalType} • {item.product.weight}
                        </p>
                        <p className="font-sans text-xs font-bold text-burgundy-900 mt-2">
                          {formatPrice(item.product.price)}
                        </p>

                        {/* Adjust Quantities */}
                        <div className="flex items-center gap-3 mt-3">
                          <div className="flex items-center border border-gold-600/30 rounded bg-white">
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                              className="px-2 py-1 text-burgundy-900 hover:bg-gold-50 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 font-sans text-xs font-medium text-burgundy-950">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                              className="px-2 py-1 text-burgundy-900 hover:bg-gold-50 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            className="p-1 text-gray-400 hover:text-burgundy-600 transition-colors"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Subtotal & Action Footer */}
              {cart.length > 0 && (
                <div className="p-6 bg-white border-t border-gold-600/20 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-sm text-gray-600 font-medium">Estimated Subtotal</span>
                    <span className="font-serif text-lg font-bold text-burgundy-950">{formatPrice(cartSubtotal)}</span>
                  </div>
                  <p className="font-sans text-[11px] text-gray-400 leading-normal">
                    * Including luxury tax and certified jewelry insurance. Delivery across India is completely complimentary and highly secure.
                  </p>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <button
                      onClick={() => {
                        const confirmCheckout = window.confirm(
                          `Thank you for simulating your purchase of ${formatPrice(cartSubtotal)}! This is a demo. Would you like to clear your shopping bag?`
                        );
                        if (confirmCheckout) {
                          clearCart();
                          setIsCartOpen(false);
                        }
                      }}
                      className="w-full bg-burgundy-900 text-gold-50 py-3 text-xs font-bold uppercase tracking-widest hover:bg-burgundy-800 transition-all rounded text-center"
                    >
                      Simulate Pay
                    </button>
                    <a
                      href={`https://wa.me/919999999999?text=Hello%20Tarangini%20Jewelry,%20I%20would%20like%20to%20enquire%20about%20ordering%20these%20items%20from%20my%20bag:%20${encodeURIComponent(
                        cart.map(item => `${item.product.name} (Qty: ${item.quantity})`).join(", ")
                      )}.%20Total%20Value:%20${encodeURIComponent(formatPrice(cartSubtotal))}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-white border border-burgundy-900 text-burgundy-900 hover:bg-burgundy-50 py-3 text-xs font-bold uppercase tracking-widest transition-all rounded text-center flex items-center justify-center gap-1.5"
                    >
                      <PhoneCall className="w-3.5 h-3.5" /> WhatsApp
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
