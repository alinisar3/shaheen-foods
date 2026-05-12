"use client";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Award, ShieldCheck, Heart, Leaf, Star } from 'lucide-react';
import { useRef } from 'react';

export default function HeritagePage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const values = [
    { icon: Award, title: "Royal Quality", desc: "Hand-picked spices from the valleys of the East." },
    { icon: ShieldCheck, title: "100% Halal", desc: "Upholding the sacred traditions of purity." },
    { icon: Leaf, title: "No Additives", desc: "Only nature's finest. No chemicals, no compromises." },
    { icon: Heart, title: "Family Soul", desc: "Recipes passed down through three generations." }
  ];

  const milestones = [
    { year: "1994", title: "The Humble Beginning", desc: "A small family kitchen with a big dream of purity." },
    { year: "2005", title: "Mastering the Spice", desc: "Perfecting the secret blend that defines the Shaheen zest." },
    { year: "2018", title: "Going Global", desc: "Taking our home-made heritage to dining tables worldwide." },
    { year: "Today", title: "Your Royal Choice", desc: "Continuing the legacy of taste and trust." }
  ];

  return (
    <main className="bg-white min-h-screen" ref={containerRef}>
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-brand-navy">
        <motion.div 
          style={{ y: useTransform(scrollYProgress, [0, 1], [0, 200]) }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=2000" 
            alt="Spices"
            className="w-full h-full object-cover opacity-40 scale-110"
          />
          <div className="absolute inset-0 bg-linear-to-b from-brand-navy via-transparent to-brand-navy" />
        </motion.div>
        
        <div className="relative z-10 text-center space-y-8 px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-20 h-20 border-2 border-brand-orange rounded-full mx-auto flex items-center justify-center"
          >
            <Star className="text-brand-orange animate-spin-slow" size={32} fill="currentColor" />
          </motion.div>
          <motion.h1 
            initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
            className="text-7xl md:text-[10rem] font-black text-white tracking-tighter leading-none select-none"
          >
            A JOURNEY <br /> <span className="text-brand-orange italic font-light drop-shadow-2xl">OF TASTE</span>
          </motion.h1>
          <p className="text-brand-orange font-black tracking-[0.8em] text-[10px] uppercase">
            Founded in 1994 • The Shaheen Legacy
          </p>
        </div>
      </section>

      {/* 2. THE CRAFT SECTION (Cleaned & Simplified) */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
                <div className="space-y-4">
                    <h2 className="text-6xl font-black text-brand-navy leading-none">THE SECRET <br/> <span className="text-brand-orange underline underline-offset-8 decoration-brand-orange/20">OF HOME</span></h2>
                    <p className="text-gray-500 text-xl font-medium">Authenticity isn't a buzzword; it's our DNA.</p>
                </div>
                <div className="grid grid-cols-2 gap-8">
                    {/* FIXED: rounded-[2rem] -> rounded-4xl */}
                    <div className="p-8 bg-gray-50 rounded-4xl border-b-4 border-brand-orange shadow-xl hover:shadow-2xl transition-all">
                        <span className="text-4xl font-black text-brand-navy">30+</span>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Years of Excellence</p>
                    </div>
                    {/* FIXED: rounded-[2rem] -> rounded-4xl */}
                    <div className="p-8 bg-gray-50 rounded-4xl border-b-4 border-brand-navy shadow-xl hover:shadow-2xl transition-all">
                        <span className="text-4xl font-black text-brand-navy">100%</span>
                        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2">Natural Ingredients</p>
                    </div>
                </div>
                <p className="text-gray-600 leading-relaxed text-lg italic border-l-4 border-brand-orange pl-8">
                    "We don't just cook meals; we share family traditions. Every Shaheen product is a promise of quality, delivered straight to your dining table."
                </p>
            </div>

            {/* AESTHETIC VISUAL (Simplified to one large high-quality image) */}
            {/* FIXED: h-[600px] -> h-150 */}
            <div className="relative h-150 rounded-[3rem] overflow-hidden shadow-2xl group">
                <img 
                    src="https://images.unsplash.com/photo-1532336414038-cf19250c5757?q=80&w=800" 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                    alt="Authentic Spices"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-navy/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-12">
                    <p className="text-white font-black uppercase tracking-[0.3em] text-xs">Quality since day one</p>
                </div>
            </div>
        </div>
      </section>

      {/* 3. VERTICAL TIMELINE SECTION */}
      <section className="bg-brand-navy py-32 px-6 overflow-hidden">
        <div className="max-w-4xl mx-auto relative">
            <div className="text-center mb-24">
                <h2 className="text-5xl font-black text-white uppercase tracking-tighter">The Legacy <span className="text-brand-orange italic font-light">Timeline</span></h2>
            </div>
            
            {/* The Line - FIXED: w-[2px] -> w-0.5 */}
            <div className="absolute left-1/2 top-[20%] bottom-0 w-0.5 bg-white/10 -translate-x-1/2 hidden md:block" />

            <div className="space-y-32">
                {milestones.map((m, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: i % 2 === 0 ? -100 : 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className={`flex flex-col md:flex-row items-center gap-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                    >
                        <div className="flex-1 text-center md:text-right">
                           <div className={`space-y-4 ${i % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                                <span className="text-brand-orange text-6xl font-black opacity-40">{m.year}</span>
                                <h4 className="text-2xl font-black text-white">{m.title}</h4>
                                <p className="text-gray-400 text-sm max-w-xs mx-auto md:mx-0 inline-block">{m.desc}</p>
                           </div>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-brand-orange border-8 border-brand-navy z-10 shrink-0 shadow-[0_0_20px_rgba(255,87,34,0.5)]" />
                        <div className="flex-1 hidden md:block" />
                    </motion.div>
                ))}
            </div>
        </div>
      </section>

      {/* 4. THE STANDARDS SECTION */}
      <section className="py-32 px-6 bg-[#fcfcfc]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
            {values.map((v, i) => (
                <div key={i} className="relative p-10 bg-white rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.03)] border border-gray-100 group overflow-hidden">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-orange/5 rounded-bl-full transition-all group-hover:w-full group-hover:h-full group-hover:rounded-none duration-500" />
                    <v.icon className="text-brand-orange mb-8 relative z-10" size={48} strokeWidth={1} />
                    <h4 className="text-xl font-black text-brand-navy mb-4 relative z-10">{v.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed relative z-10">{v.desc}</p>
                </div>
            ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}