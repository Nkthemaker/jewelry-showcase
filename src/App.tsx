import React from "react";
import { ShowcaseProvider, useShowcase } from "./context/ShowcaseContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Catalog } from "./pages/Catalog";
import { ProductDetailModal } from "./components/ProductDetailModal";
import { AnimatePresence } from "motion/react";

const AppContent: React.FC = () => {
  const { activeTab, selectedProduct, setSelectedProduct } = useShowcase();

  return (
    <div className="min-h-screen flex flex-col bg-gold-50/20 text-gray-950 font-sans selection:bg-gold-200 selection:text-burgundy-950">
      
      {/* 1. STICKY BLUR NAVBAR */}
      <Navbar />

      {/* 2. DYNAMIC MAIN BODY */}
      <main className="flex-grow">
        {activeTab === "home" ? <Home /> : <Catalog />}
      </main>

      {/* 3. BRAND FOOTER */}
      <Footer />

      {/* 4. IMMERSIVE PRODUCT SPEC DETAIL MODAL OVERLAY */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </AnimatePresence>

    </div>
  );
};

export default function App() {
  return (
    <ShowcaseProvider>
      <AppContent />
    </ShowcaseProvider>
  );
}
