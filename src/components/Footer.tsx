import React, { useState } from "react";
import { Mail, ShieldCheck, Award, RefreshCw, Heart, MapPin, Phone, MessageSquare } from "lucide-react";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="bg-burgundy-900 text-[#FDFBF7] border-t border-gray-800">
      
      {/* 1. TRUST BADGES ROW */}
      <div className="border-b border-gray-800 bg-[#151515]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
            
            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-none bg-white/5 flex items-center justify-center text-gold-600 border border-white/10">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-gold-600">
                  100% Certified Jewelry
                </h4>
                <p className="font-sans text-xs text-gray-400 mt-1 max-w-xs mx-auto md:mx-0 font-light">
                  Every masterpiece features official BIS Hallmarks & GIA, IGI or SGL authentic gem certifications.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-none bg-white/5 flex items-center justify-center text-gold-600 border border-white/10">
                <RefreshCw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-gold-600">
                  Lifetime Value & Exchange
                </h4>
                <p className="font-sans text-xs text-gray-400 mt-1 max-w-xs mx-auto md:mx-0 font-light">
                  Enjoy absolute transparent pricing and dynamic exchange policies on our heritage designs.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4">
              <div className="w-12 h-12 rounded-none bg-white/5 flex items-center justify-center text-gold-600 border border-white/10">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-gold-600">
                  Bespoke Handcrafting
                </h4>
                <p className="font-sans text-xs text-gray-400 mt-1 max-w-xs mx-auto md:mx-0 font-light">
                  Meticulously shaped by expert master-karigars keeping India's royal aesthetic alive.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 2. DETAILED COLUMNS & NEWSLETTER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <span className="font-serif text-2xl italic font-bold tracking-tighter text-gold-600">
                SVARNA
              </span>
            </div>
            <p className="font-sans text-xs text-gray-400 leading-relaxed font-light">
              Carrying forward centuries of Indian royal craftsmanship, Svarna presents majestic jewelry carved with pure devotion and modern vision.
            </p>
            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <MapPin className="w-4 h-4 text-gold-600 flex-shrink-0" />
                <span> Townhall, Coimbatore, India</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-400 font-light">
                <Phone className="w-4 h-4 text-gold-600 flex-shrink-0" />
                <span>+91 1234567890 </span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-serif text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-4">
              Our Collections
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li>
                <a href="#necklaces" className="hover:text-gold-600 transition-colors">Royal Necklaces</a>
              </li>
              <li>
                <a href="#rings" className="hover:text-gold-600 transition-colors">Solitaire & Cluster Rings</a>
              </li>
              <li>
                <a href="#bangles" className="hover:text-gold-600 transition-colors">Heritage Kada Bangles</a>
              </li>
              <li>
                <a href="#earrings" className="hover:text-gold-600 transition-colors">Chandelier & Jhumka Earrings</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Corporate Policy */}
          <div>
            <h4 className="font-serif text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-4">
              Golden Standard
            </h4>
            <ul className="space-y-2 text-xs text-gray-400 font-light">
              <li>Virtual Video Store Tour</li>
              <li>BIS Hallmark Verification</li>
              <li>15-Day Return Guarantee</li>
              <li>Authorized Brand Store Locator</li>
              <li>Gold Investment Plans</li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="space-y-4">
            <h4 className="font-serif text-xs font-semibold uppercase tracking-[0.2em] text-gold-600 mb-1">
              Join the Svarna Court
            </h4>
            <p className="font-sans text-xs text-gray-400 font-light">
              Receive private invitations to preview new capsule launches and exclusive heritage discounts.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-white/5 border border-white/10 rounded-none py-2 pl-3 pr-10 text-xs text-[#FDFBF7] placeholder-gray-500 focus:outline-none focus:border-gold-600"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-gold-600 hover:text-gold-500 transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </div>
              
              {subscribed && (
                <p className="text-[11px] text-green-400 font-medium">
                  ✓ Successfully subscribed! Check your inbox soon.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom copyright statement */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] text-gray-500 font-light">
          <p>© {new Date().getFullYear()} Svarna Fine Jewelry Ltd. Crafted with absolute devotion.</p>
          <p className="mt-2 sm:mt-0 flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5  fill-white" /> for Indian Heritage.
          </p>
        </div>
      </div>
    </footer>
  );
};
