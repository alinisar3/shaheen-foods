"use client";
import { useSearchParams } from 'next/navigation'; // Add this import
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { motion } from 'framer-motion';

export default function ProductsPage() {
  const searchParams = useSearchParams();
  const search = searchParams.get('search')?.toLowerCase() || "";

  // Filter products based on search query
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(search) || 
    product.category.toLowerCase().includes(search)
  );

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <section className="pt-40 pb-20 bg-brand-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=2000" className="w-full h-full object-cover" alt="Background" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <span className="text-brand-orange font-black tracking-[0.5em] text-[10px] uppercase">
                {search ? `Search Results for "${search}"` : "Complete Collection"}
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white leading-none tracking-tighter uppercase">
              {search ? "SEARCH" : "OUR"} <span className="text-brand-orange">{search ? "RESULTS" : "MENU"}</span>
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto font-medium">
              {filteredProducts.length > 0 
                ? "Explore our full range of authentic, gourmet home made food crafted for the royal taste."
                : "We couldn't find exactly what you're looking for, but check out these other favorites!"}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center mb-16 border-b border-gray-100 pb-8">
            <p className="font-black text-brand-navy text-sm uppercase tracking-widest">
                Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'Item' : 'Items'}
            </p>
            {search && (
                <button 
                  onClick={() => window.location.href = '/products'}
                  className="text-[10px] font-black uppercase tracking-widest text-brand-orange underline underline-offset-4 cursor-pointer"
                >
                    Clear Search
                </button>
            )}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {filteredProducts.map((product, index) => (
              <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
              >
                  <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : (
            <div className="py-20 text-center">
                <h3 className="text-2xl font-black text-brand-navy opacity-20 uppercase tracking-widest">No Products Found</h3>
            </div>
        )}
      </section>

      <Footer />
    </main>
  );
}