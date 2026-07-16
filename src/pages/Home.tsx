import React, { useRef } from "react";
import { useShowcase } from "../context/ShowcaseContext";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { ChevronLeft, ChevronRight, Award, ShieldCheck, HelpCircle, Star, Sparkles, MapPin } from "lucide-react";
import { motion } from "motion/react";

export const Home: React.FC = () => {
  const { setActiveTab, setSelectedCategoryFilter, setSelectedProduct } = useShowcase();
  const carouselRef = useRef<HTMLDivElement>(null);

  const featuredProducts = products.filter((p) => p.isFeatured);

  const categories = [
    {
      name: "Necklaces",
      tagline: "Royal Chokers & Haars",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=300"
    },
    {
      name: "Rings",
      tagline: "Imperial Solitaires",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=300"
    },
    {
      name: "Bangles",
      tagline: "Traditional Kadas",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=300"
    },
    {
      name: "Earrings",
      tagline: "Chandelier Drops & Jhumkas",
      image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&q=80&w=300"
    }
  ];

  const handleCategoryClick = (categoryName: string) => {
    setSelectedCategoryFilter(categoryName);
    setActiveTab("catalog");
  };

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const scrollAmount = 320;
      carouselRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className="space-y-20 pb-16">
      
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative h-[85vh] w-full overflow-hidden flex items-center justify-center">
        {/* Cinematic Backdrop Image with warm dark velvet styling */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&q=80&w=1600"
            alt="Royal Jewelry Collection Backdrop"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-102 filter brightness-[0.4]"
          />
          {/* Burgundy & gold gradient shade mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-burgundy-950 via-transparent to-white/20" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-2 text-gold-600 font-sans text-xs sm:text-sm font-bold uppercase letter-spacing-wide"
          >
            <span>The Svarna Legacy</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="font-serif text-4xl sm:text-6xl font-normal tracking-wide text-white leading-tight"
          >
            Where Heritage Shines <br />
            <span className="text-gold-600 italic font-serif font-light">In Every Carat</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="font-sans text-xs sm:text-sm text-gray-200 max-w-xl mx-auto font-light leading-relaxed tracking-wider"
          >
            Bespoke 22 Karat gold masterpieces, hand-carved with royal temple filigree and certified diamonds by India’s legendary karigars.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => {
                setSelectedCategoryFilter("All");
                setActiveTab("catalog");
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-burgundy-900 hover:bg-burgundy-800 text-white font-sans font-semibold text-xs uppercase letter-spacing-wide rounded-none transition-all"
            >
              Explore Catalog
            </button>
            <button
              onClick={() => {
                setSelectedCategoryFilter("Necklaces");
                setActiveTab("catalog");
              }}
              className="w-full sm:w-auto px-8 py-3.5 bg-transparent border border-white hover:bg-white/10 text-white font-sans font-semibold text-xs uppercase letter-spacing-wide rounded-none transition-all"
            >
              The Bridal Edit
            </button>
          </motion.div>
        </div>

        {/* Floating Store Locator Badge */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 px-4 py-2 bg-[#FDFBF7]/90 backdrop-blur-md border border-gray-100 rounded-none text-charcoal font-sans text-[11px] uppercase letter-spacing-wide font-medium">
          <MapPin className="w-3.5 h-3.5 text-burgundy-900" />
          <span>Flagship Galleries open in Chennai • Vellore • Coimbatore • Madurai</span>
        </div>
      </section>

      {/* 2. CATEGORY SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="font-sans text-xs uppercase font-semibold tracking-widest text-gold-600">
            Handcrafted Treasures
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-burgundy-900 tracking-wide">
            Shop Exquisite Categories
          </h2>
          <div className="h-[1px] w-12 bg-gold-600 mx-auto" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              onClick={() => handleCategoryClick(cat.name)}
              className="group cursor-pointer text-center space-y-4"
            >
              {/* Modern Square Visual Image Card */}
              <div className="relative aspect-square w-36 sm:w-44 mx-auto rounded-none overflow-hidden border border-gray-200/60 hover:border-gold-600/50 shadow-none transition-all duration-500 bg-white">
                <img
                  src={cat.image}
                  alt={cat.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full rounded-sm object-cover group-hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-burgundy-900/5 group-hover:bg-burgundy-900/15 transition-all duration-300" />
              </div>

              <div className="space-y-0.5">
                <h3 className="font-serif text-sm sm:text-base font-medium text-burgundy-900 group-hover:text-gold-600 transition-colors uppercase letter-spacing-wide">
                  {cat.name}
                </h3>
                <p className="font-sans text-[10px] sm:text-xs text-gray-400 tracking-wider font-light">
                  {cat.tagline}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COLLECTION HORIZONTAL CAROUSEL */}
      <section className="bg-white py-16 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="font-sans text-xs uppercase font-semibold tracking-widest text-gold-600">
                Curated Collections
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-light text-burgundy-900 tracking-wide">
                Heritage Masterpieces
              </h2>
            </div>

            {/* Slider Navigation Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollCarousel("left")}
                className="p-2.5 rounded-none border border-gray-200 bg-white text-burgundy-900 hover:bg-gold-50 transition-all shadow-none"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollCarousel("right")}
                className="p-2.5 rounded-none border border-gray-200 bg-white text-burgundy-900 hover:bg-gold-50 transition-all shadow-none"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrolling Row */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 no-scrollbar scroll-smooth snap-x snap-mandatory"
          >
            {featuredProducts.map((product) => (
              <div key={product.id} className="w-[280px] sm:w-[320px] flex-shrink-0 snap-start">
                <ProductCard product={product} />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. BRAND VALUES & TRUST BADGES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#FDFBF7] border border-gray-200/80 rounded-none p-8 sm:p-12 shadow-none flex flex-col md:flex-row items-center gap-8">
          <div className="w-full md:w-1/2 space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F5E9EA] rounded-none text-burgundy-900 text-[10px] font-bold font-sans uppercase letter-spacing-wide">
              <span>Uncompromised Quality</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-light text-burgundy-900 tracking-wide">
              The Svarna Guarantee
            </h3>
            <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light tracking-wide">
              We understand that purchasing luxury jewelry is an investment of trust, love, and celebration. Each piece leaving our hands is stamped with ultimate state-verified credentials, crafted only with conflict-free diamonds and pure gold, backed by lifetime security support.
            </p>
            <div className="pt-2 flex flex-wrap gap-4 text-[10px] font-bold text-burgundy-900 uppercase letter-spacing-wide">
              <span className="flex items-center gap-1.5">
                ✓ BIS Hallmarked
              </span>
              <span className="flex items-center gap-1.5">
                ✓ Free Insured Delivery
              </span>
              <span className="flex items-center gap-1.5">
                ✓ Lifetime Exchange
              </span>
            </div>
          </div>

          <div className="w-full md:w-1/2 aspect-video rounded-none overflow-hidden shadow-none border border-gray-100">
            <img
              src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800"
              alt="Artisan gold filigree crafting"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

    </div>
  );
};
