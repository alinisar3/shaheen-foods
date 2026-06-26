"use client";
import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image'; // 1. Added Next.js Image import
import { useRouter } from 'next/navigation';
import { ShoppingCart, Search, Menu, X, ArrowRight } from 'lucide-react';
import { useCart } from "@/app/CartContext";
import { products } from '@/data/products';
import { motion, AnimatePresence } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  price: string;
  category: string;
  image: string;
}

export default function Navbar() {
  const { setCartOpen, cartCount } = useCart();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const suggestions: Product[] = searchQuery.trim().length > 1
    ? products.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
      closeSearch();
    }
  };

  const handleSuggestionClick = (name: string) => {
    router.push(`/products?search=${encodeURIComponent(name)}`);
    closeSearch();
  };

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery("");
  };

  return (
    <nav className="fixed w-[95%] top-4 left-1/2 -translate-x-1/2 z-50 bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center">
        
        {/* 1. LEFT SIDE: LOGO */}
        <div className="flex-1 flex justify-start">
          <Link href="/" className="text-2xl font-black italic tracking-tighter text-brand-navy cursor-pointer shrink-0">
            SHAHEEN<span className="text-brand-orange underline decoration-brand-yellow underline-offset-4">FOODS</span>
          </Link>
        </div>

        {/* 2. CENTER: NAVIGATION LINKS */}
        <div className={`hidden md:flex flex-none space-x-10 font-bold text-sm text-brand-navy uppercase tracking-widest transition-opacity duration-300 ${isSearchOpen ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <Link href="/" className="hover:text-brand-orange transition-colors cursor-pointer">Home</Link>
          <Link href="/products" className="hover:text-brand-orange transition-colors cursor-pointer">Products</Link>
          <Link href="/deals" className="hover:text-brand-orange transition-colors cursor-pointer">Deals</Link>
          <Link href="/track" className="hover:text-brand-orange transition-colors cursor-pointer">Track Order</Link>
          <Link href="/heritage" className="hover:text-brand-orange transition-colors cursor-pointer">Heritage</Link>
        </div>

        {/* 3. RIGHT SIDE: ACTIONS */}
        <div className="flex-1 flex items-center gap-2 sm:gap-4 justify-end h-full">
          
          <div className="relative flex items-center justify-end flex-1 max-w-75 h-full">
            <AnimatePresence>
              {isSearchOpen && (
                <div className="absolute right-0 top-0 h-full w-full flex flex-col justify-center z-50">
                  {/* Search Input Field */}
                  <motion.form 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    onSubmit={handleSearchSubmit}
                    className="relative flex items-center w-full"
                  >
                    <input 
                      autoFocus
                      type="text" 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="What are you craving?"
                      className="w-full bg-white border-2 border-brand-orange shadow-xl rounded-xl px-4 py-2.5 text-sm font-bold text-brand-navy outline-hidden"
                    />
                    <button type="button" onClick={closeSearch} className="absolute right-3 text-gray-400 hover:text-brand-navy cursor-pointer">
                      <X size={18} />
                    </button>
                  </motion.form>

                  {/* SUGGESTION DROPDOWN */}
                  <AnimatePresence>
                    {suggestions.length > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-14 left-0 w-full bg-white rounded-2xl shadow-3d border border-gray-100 overflow-hidden"
                      >
                        <div className="p-3 border-b border-gray-50 bg-gray-50/50">
                            <span className="text-[9px] font-black uppercase text-gray-400 tracking-[0.2em]">Quick Suggestions</span>
                        </div>
                        {suggestions.map((item: Product) => (
                          <div 
                            key={item.id}
                            onClick={() => handleSuggestionClick(item.name)}
                            className="flex items-center gap-4 p-3 hover:bg-brand-orange/5 cursor-pointer group transition-all"
                          >
                            {/* 2. FIXED: Replaced <img> with Next.js <Image /> */}
                            <Image 
                              src={item.image} 
                              alt={item.name} 
                              width={40} 
                              height={40} 
                              className="w-10 h-10 rounded-lg object-cover shadow-sm group-hover:scale-110 transition-transform" 
                            />
                            <div className="flex-1">
                                <h4 className="text-xs font-bold text-brand-navy group-hover:text-brand-orange transition-colors">{item.name}</h4>
                                <p className="text-[10px] text-gray-400 font-medium">{item.category}</p>
                            </div>
                            <ArrowRight size={14} className="text-gray-200 group-hover:text-brand-orange transition-all -translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100" />
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </AnimatePresence>

            {!isSearchOpen && (
              <button onClick={() => setIsSearchOpen(true)} className="p-2 text-brand-navy hover:text-brand-orange transition-colors cursor-pointer">
                <Search size={20} />
              </button>
            )}
          </div>

          <button onClick={() => setCartOpen(true)} className="bg-brand-orange p-2.5 rounded-xl text-white shadow-lg hover:scale-110 transition-transform relative cursor-pointer shrink-0">
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-navy text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-in zoom-in duration-300">
                {cartCount}
              </span>
            )}
          </button>
          <Menu className="md:hidden text-brand-navy cursor-pointer shrink-0" />
        </div>

      </div>
    </nav>
  );
}