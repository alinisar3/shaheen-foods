"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center overflow-hidden bg-brand-navy">
      {/* 1. Immersive Full-Screen Background */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000" 
          alt="Gourmet Platter"
          className="w-full h-full object-cover"
        />
        {/* Cinematic Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-r from-brand-navy via-brand-navy/70 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-brand-navy/50 via-transparent to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-3xl">
          {/* 2. Floating Aesthetic Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 mb-8"
          >
            <span className="w-12 h-0.5 bg-brand-orange"></span>
            <span className="text-brand-orange font-black tracking-[0.5em] text-[10px] uppercase">
              Est. 1994 | Authentic Home Made
            </span>
          </motion.div>

          {/* 3. Bold Minimalist Typography */}
          <motion.h1 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-7xl md:text-[10rem] font-black text-white leading-[0.8] tracking-tighter mb-10"
          >
            THE <br />
            <span className="text-brand-orange">SHAHEEN</span> <br />
            <span className="text-transparent border-t-0 bg-clip-text bg-linear-to-b from-white to-white/20 italic font-light drop-shadow-2xl">
              LEGACY.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-gray-300 text-lg md:text-xl max-w-lg font-medium leading-relaxed mb-12"
          >
            We don't just cook meals; we share family traditions. Experience the gold standard of authentic home-made food delivered straight to your Doorstep.
          </motion.p>
          
          {/* 4. Action Buttons with Depth */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="flex flex-wrap items-center gap-8"
          >
            {/* UPDATED BUTTON: NOW NAVIGATES TO PRODUCTS */}
            <Link href="/products">
              <button className="bg-brand-orange text-white px-14 py-6 rounded-2xl font-black uppercase tracking-widest text-xs shadow-[0_25px_60px_rgba(255,87,34,0.4)] hover:-translate-y-2 hover:shadow-[0_35px_70px_rgba(255,87,34,0.5)] active:scale-95 transition-all duration-500 cursor-pointer">
                Start Your Order
              </button>
            </Link>

            <button className="flex items-center gap-4 group cursor-pointer">
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-brand-navy transition-all duration-500">
                <Play size={18} fill="currentColor" />
              </div>
              <span className="text-white text-xs font-black uppercase tracking-widest group-hover:text-brand-orange transition-colors">
                Our Heritage
              </span>
            </button>
          </motion.div>
        </div>
      </div>

      {/* 5. Scroll Indicator (Aesthetic Detail) */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 text-white/30 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em]">Explore</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}