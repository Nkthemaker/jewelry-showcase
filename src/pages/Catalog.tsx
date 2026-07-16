import React, { useState, useMemo } from "react";
import { useShowcase } from "../context/ShowcaseContext";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { FilterSidebar } from "../components/FilterSidebar";
import { SlidersHorizontal, Grid3X3, Trash2, Heart, Sparkles, FilterX } from "lucide-react";

export const Catalog: React.FC = () => {
  const {
    wishlist,
    toggleWishlist,
    searchQuery,
    setSearchQuery,
    selectedCategoryFilter,
    setSelectedCategoryFilter
  } = useShowcase();

  // Filter States
  const [selectedMetal, setSelectedMetal] = useState("All");
  const [maxPrice, setMaxPrice] = useState(800000);
  const [sortBy, setSortBy] = useState("featured");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Check if we are in "Wishlist" mode via the global search/wishlist trigger
  const isWishlistOnlyMode = searchQuery.toLowerCase() === "wishlist";

  // Heavy dynamic filtering and sorting calculations using useMemo
  const processedProducts = useMemo(() => {
    let result = [...products];

    // 1. Wishlist Mode Filter
    if (isWishlistOnlyMode) {
      result = result.filter((product) => wishlist.includes(product.id));
    }

    // 2. Search Query matching (if not the special 'wishlist' keyword)
    if (searchQuery && !isWishlistOnlyMode) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (product) =>
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.metalType.toLowerCase().includes(query) ||
          product.productCode.toLowerCase().includes(query)
      );
    }

    // 3. Category Filter
    if (selectedCategoryFilter !== "All") {
      result = result.filter((product) => product.category === selectedCategoryFilter);
    }

    // 4. Metal Shade Filter
    if (selectedMetal !== "All") {
      const metalQuery = selectedMetal.toLowerCase();
      result = result.filter((product) =>
        product.metalType.toLowerCase().includes(metalQuery)
      );
    }

    // 5. Price Cap Filter
    result = result.filter((product) => product.price <= maxPrice);

    // 6. Sorting
    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // "featured" -> puts isFeatured: true first
      result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
    }

    return result;
  }, [wishlist, searchQuery, selectedCategoryFilter, selectedMetal, maxPrice, sortBy, isWishlistOnlyMode]);

  const handleResetAll = () => {
    setSelectedCategoryFilter("All");
    setSelectedMetal("All");
    setMaxPrice(800000);
    setSortBy("featured");
    if (isWishlistOnlyMode) {
      setSearchQuery("");
    }
  };

  const handleClearWishlist = () => {
    if (window.confirm("Are you sure you want to clear your saved favorites?")) {
      wishlist.forEach((id) => toggleWishlist(id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-gray-150">
        <div className="space-y-2">
          {/* Section Breadcrumbs / Mode Indicator */}
          <div className="flex items-center gap-1.5 text-xs font-semibold text-gold-600 uppercase tracking-widest font-sans">
            <span>Our Showrooms</span>
            <span>/</span>
            <span className="text-burgundy-900 font-bold">
              {isWishlistOnlyMode ? "My Wishlisted Gems" : "The Complete Exhibition"}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-light text-burgundy-900 tracking-wide flex items-center gap-2">
            {isWishlistOnlyMode ? (
              <>
                <Heart className="w-7 h-7 text-burgundy-600 fill-burgundy-600" />
                <span>Your Sacred Favorites</span>
              </>
            ) : (
              <>
                <span>Exquisite Jewelry Catalog</span>
              </>
            )}
          </h1>

          <p className="font-sans text-xs sm:text-sm text-gray-500 max-w-xl font-light">
            {isWishlistOnlyMode
              ? "A privately saved vault containing your favorite pieces for future consultations."
              : "Discover majestic necklaces, custom wedding rings, and bridal sets designed to capture lifetime smiles."}
          </p>
        </div>

        {/* Wishlist Clearing Action */}
        {isWishlistOnlyMode && wishlist.length > 0 && (
          <button
            onClick={handleClearWishlist}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-burgundy-900 hover:text-white hover:bg-burgundy-900 border border-burgundy-900 rounded-none transition-all w-fit"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Favorites
          </button>
        )}
      </div>

      {/* CATALOG TWO-COLUMN LAYOUT */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Filter Column (Desktop) & Floating Mobile Trigger */}
        <div className="lg:block">
          <FilterSidebar
            selectedCategory={selectedCategoryFilter}
            setSelectedCategory={setSelectedCategoryFilter}
            selectedMetal={selectedMetal}
            setSelectedMetal={setSelectedMetal}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
            sortBy={sortBy}
            setSortBy={setSortBy}
            resetAll={handleResetAll}
            isMobileFilterOpen={isMobileFilterOpen}
            setIsMobileFilterOpen={setIsMobileFilterOpen}
          />
        </div>

        {/* Right Product Grid Area */}
        <div className="flex-1 space-y-6">
          
          {/* Quick Info & Mobile Filter Toggle Trigger */}
          <div className="bg-white border border-gray-200 rounded-none p-4 flex items-center justify-between shadow-none">
            <div className="flex items-center gap-2 font-sans text-xs text-gray-500">
              <Grid3X3 className="w-4 h-4 text-burgundy-900" />
              <span>
                Showing <strong>{processedProducts.length}</strong> masterpiece{processedProducts.length !== 1 ? "s" : ""}
                {searchQuery && searchQuery !== "wishlist" ? ` for "${searchQuery}"` : ""}
              </span>
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-1.5 px-4 py-2 bg-burgundy-900 text-white hover:bg-burgundy-800 rounded-none text-xs font-bold uppercase tracking-widest transition-all"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>
          </div>

          {/* PRODUCT CARDS GRID */}
          {processedProducts.length === 0 ? (
            <div className="border border-gray-200 rounded-none bg-white p-12 text-center flex flex-col items-center justify-center space-y-5 shadow-none">
              <div className="w-16 h-16 rounded-none bg-gray-50 flex items-center justify-center border border-gray-100">
                <FilterX className="w-8 h-8 text-gold-600" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-bold text-burgundy-900">No Matching Jewelry Found</h3>
                <p className="font-sans text-xs text-gray-400 max-w-sm mx-auto font-light">
                  Adjust your filters, clear your search keyword, or contact our flagships to design a custom bespoke layout.
                </p>
              </div>
              <button
                onClick={handleResetAll}
                className="px-6 py-2.5 bg-burgundy-900 text-white hover:bg-burgundy-800 text-xs font-bold uppercase tracking-widest transition-all rounded-none"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {processedProducts.map((product) => (
                <div key={product.id} className="animate-fade-in-up">
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};
