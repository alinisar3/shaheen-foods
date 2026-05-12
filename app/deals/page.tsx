"use client";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { deals } from '@/data/products';
import { useCart } from "@/app/CartContext";
import { motion } from 'framer-motion';
import { Tag, Zap, Clock, ChevronRight } from 'lucide-react';

export default function DealsPage() {
  const { addToCart } = useCart();

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      {/* 1. Cinematic Flash Sale Hero */}
      <section className="relative pt-48 pb-24 overflow-hidden bg-brand-navy">
        {/* Background Image - Specific to this area only */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000" 
            alt="Gourmet BBQ Deals"
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          {/* Professional Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/80 via-transparent to-brand-navy" />
          <div className="absolute inset-0 bg-brand-navy/40 backdrop-blur-[2px]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col items-center text-center">
          {/* Animated Badge */}
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-white text-brand-orange px-6 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.4em] mb-8 shadow-[0_10px_30px_rgba(255,255,255,0.2)] flex items-center gap-2"
          >
            <Zap size={14} fill="currentColor" className="animate-pulse" /> Flash Sale is Live
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="text-7xl md:text-[10rem] font-black text-white leading-[0.8] tracking-tighter mb-10"
          >
            BIG SAVINGS <br /> 
            <span className="text-brand-orange drop-shadow-[0_10px_30px_rgba(255,87,34,0.5)]">BIG TASTE</span>
          </motion.h1>

          {/* Countdown Timer UI */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-6 text-white font-black tracking-widest text-xs bg-white/10 border border-white/20 px-10 py-5 rounded-3xl backdrop-blur-xl shadow-2xl"
          >
            <div className="flex items-center gap-3 border-r border-white/20 pr-6">
                <Clock size={18} className="text-brand-orange" /> 
                <span>ENDS IN:</span>
            </div>
            <div className="flex gap-4 italic text-brand-yellow">
                <span>05H</span> : <span>42M</span> : <span>19S</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Deals Grid */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between mb-16">
            <h2 className="text-4xl font-black text-brand-navy tracking-tighter">Exclusive <span className="text-brand-orange underline decoration-brand-orange/20 underline-offset-8">Bundles</span></h2>
            <div className="hidden md:flex items-center gap-2 text-gray-400 font-bold text-xs uppercase tracking-widest cursor-pointer hover:text-brand-orange transition-colors">
                View All Coupons <ChevronRight size={16} />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {deals.map((deal, index) => (
            <motion.div 
              key={deal.id}
              whileHover={{ y: -15 }}
              className="group relative bg-white rounded-[3rem] overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.05)] border border-gray-100 hover:shadow-[0_30px_80px_rgba(255,87,34,0.15)] transition-all duration-500"
            >
              {/* Discount Badge */}
              <div className="absolute top-8 left-8 z-20 bg-brand-orange text-white px-5 py-2 rounded-2xl font-black text-[10px] tracking-widest shadow-xl uppercase">
                {deal.discount}
              </div>

              {/* Product Image */}
              <div className="relative h-96 overflow-hidden">
                <img src={deal.image} alt={deal.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute inset-0 bg-brand-navy/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center p-12">
                    <button 
                      onClick={() => addToCart(deal)}
                      className="w-full bg-white text-brand-navy py-5 rounded-2xl font-black uppercase text-xs tracking-widest cursor-pointer hover:bg-brand-orange hover:text-white transition-all shadow-2xl"
                    >
                        Add Deal to Bag
                    </button>
                </div>
              </div>

              {/* Text Info */}
              <div className="p-10 space-y-4">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.3em]">{deal.category}</span>
                <h3 className="text-3xl font-black text-brand-navy tracking-tight leading-none">{deal.name}</h3>
                <div className="flex items-end gap-4 pt-4">
                    <span className="text-4xl font-black text-brand-navy leading-none">Rs.{deal.price}</span>
                    <span className="text-gray-300 line-through font-bold text-lg leading-none">Rs.{deal.originalPrice}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Aesthetic Coupon Banner */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto bg-brand-navy rounded-[4rem] p-12 md:p-24 relative overflow-hidden flex flex-col items-center text-center shadow-3d">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-orange to-transparent"></div>
            <Tag className="text-brand-orange mb-8 animate-bounce" size={56} />
            <h2 className="text-white text-5xl md:text-7xl font-black mb-6 tracking-tighter">WANT EXTRA <span className="text-brand-orange italic">10%</span> OFF?</h2>
            <p className="text-gray-400 max-w-lg mb-12 font-medium">Unlock our secret menu and exclusive member-only discounts. No spam, just pure zest.</p>
            
            <div className="w-full max-w-xl flex flex-col md:flex-row bg-white/5 p-3 rounded-[2.5rem] border border-white/10 backdrop-blur-md gap-4">
                <input 
                    type="email" 
                    placeholder="Enter your email address" 
                    className="flex-1 bg-transparent px-8 py-4 text-white outline-none font-bold placeholder:text-gray-600" 
                />
                <button className="bg-brand-orange text-white px-12 py-5 rounded-[1.8rem] font-black uppercase text-xs tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer">
                    Get My Coupon
                </button>
            </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}