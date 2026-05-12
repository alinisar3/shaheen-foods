"use client";
import { useCart } from "@/app/CartContext";
import { Plus } from "lucide-react";

interface ProductProps {
  product: { 
    id: number; 
    name: string; 
    price: string; 
    category: string; 
    image: string 
  };
}

export default function ProductCard({ product }: ProductProps) {
  // Accessing the addToCart function from our context
  const { addToCart } = useCart();

  return (
    <div className="group relative bg-white p-5 rounded-4xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:shadow-[0_20px_50px_rgba(255,87,34,0.2)] transition-all duration-500 hover:-translate-y-3 border border-gray-100">
      
      {/* Image Container */}
      <div className="relative h-60 rounded-3xl overflow-hidden mb-6 bg-gray-100">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute top-4 left-4 bg-brand-orange text-white font-bold text-[10px] px-3 py-1 rounded-full shadow-lg tracking-widest uppercase">
          Best Seller
        </div>
      </div>

      {/* Text Content */}
      <div className="px-1">
        <p className="text-brand-orange text-[10px] font-black uppercase tracking-[0.2em] mb-2">
          {product.category}
        </p>
        <h3 className="text-brand-navy text-xl font-extrabold mb-4 leading-tight group-hover:text-brand-orange transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div>
            <span className="text-gray-400 text-xs block font-bold uppercase">Price</span>
            <span className="text-brand-navy text-2xl font-black">Rs. {product.price}</span>
          </div>

          {/* FUNCTIONAL ADD TO CART BUTTON */}
          <button 
            onClick={() => addToCart(product)}
            className="bg-brand-navy hover:bg-brand-orange text-white w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-lg hover:rotate-90 cursor-pointer"
          >
            <Plus size={24} strokeWidth={3} />
          </button>
        </div>
      </div>
    </div>
  );
}