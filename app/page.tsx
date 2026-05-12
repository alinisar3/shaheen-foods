import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import Footer from '@/components/Footer';
import { products } from '@/data/products'; 

export default function Home() {
  // Only show the first 4 products on the Home Page as "Featured"
  const featuredProducts = products.slice(0, 4);

  return (
    <main className="bg-white selection:bg-brand-orange selection:text-white">
      <Navbar />
      <Hero />
      
      {/* FEATURED PRODUCTS SECTION */}
      <section className="py-32 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-10">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-brand-orange rounded-full"></div>
              <span className="text-brand-orange font-black tracking-[0.4em] text-[10px] uppercase">
                Chef's Specials
              </span>
            </div>
            <h3 className="text-brand-navy text-6xl md:text-8xl font-black leading-[0.85] tracking-tighter">
              Mouth-Watering <br/> 
              <span className="text-gray-200 italic font-light drop-shadow-sm">Favorites</span>
            </h3>
          </div>
          
          {/* WRAPPED WITH LINK FOR NAVIGATION */}
          <Link href="/products">
            <button className="bg-brand-navy text-white px-12 py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] hover:bg-brand-orange transition-all duration-500 shadow-[0_20px_40px_rgba(15,23,42,0.2)] hover:shadow-[0_20px_40px_rgba(255,87,34,0.3)] hover:-translate-y-2 group flex items-center gap-3 cursor-pointer">
              Explore All Menu
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </Link>
        </div>

        {/* PRODUCT GRID - Showing Featured items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* LUXURY PROMO BANNER */}
      <section className="px-6 mb-32">
        <div className="max-w-7xl mx-auto bg-brand-navy rounded-[4rem] p-12 md:p-28 overflow-hidden relative shadow-[0_50px_100px_rgba(0,0,0,0.15)] border border-white/5">
          <div className="relative z-10 md:w-3/4 lg:w-2/3">
            <span className="text-brand-yellow font-black uppercase tracking-[0.5em] text-[10px] mb-6 block underline underline-offset-8 decoration-brand-orange">
              Limited Time Offer
            </span>
            <h2 className="text-white text-6xl md:text-[9rem] font-black mb-12 leading-[0.8] tracking-tighter">
              Get <span className="text-brand-orange">20%</span> <br/> 
              <span className="italic font-light opacity-80">Discount</span>
            </h2>
            <p className="text-gray-400 text-lg mb-12 max-w-sm font-medium leading-relaxed">
              Order your first meal today and unlock a world of premium home made food.
            </p>
            <button className="bg-brand-orange text-white px-16 py-6 rounded-4xl font-black text-lg uppercase tracking-tighter hover:scale-110 transition-transform duration-500 shadow-[0_25px_50px_rgba(255,87,34,0.4)] cursor-pointer">
              Claim Discount Now
            </button>
          </div>

          {/* 3D DECORATIVE BACKGROUND TEXT */}
          <div className="absolute right-[-5%] top-1/2 -translate-y-1/2 opacity-[0.03] text-[35rem] font-black text-white italic select-none pointer-events-none rotate-12">
            OFF
          </div>
          
          {/* FLOATING DECORATION */}
          <div className="absolute top-20 right-20 w-40 h-40 bg-brand-orange/10 rounded-full blur-[80px]"></div>
        </div>
      </section>

      <Footer />
    </main>
  );
}