"use client";
import Link from 'next/link';
import { motion, AnimatePresence } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/app/CartContext";

// Define the interface to fix the "any" type errors
interface CartItem {
  id: number;
  name: string;
  price: string;
  image: string;
  quantity: number;
}

export default function CartDrawer() {
  const { cart = [], isCartOpen, setCartOpen, updateQuantity, removeFromCart } = useCart();

  // Explicitly typing 'acc' as number and 'item' as CartItem
  const subtotal = (cart as CartItem[]).reduce((acc: number, item: CartItem) => {
    if (!item?.price) return acc;
    const priceStr = String(item.price).replace(/,/g, "");
    const priceNum = parseInt(priceStr) || 0;
    return acc + (priceNum * (item.quantity || 1));
  }, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 bg-brand-navy/40 backdrop-blur-sm z-100"
          />

          {/* Drawer */}
          <motion.div 
            initial={{ x: "100%" }} 
            animate={{ x: 0 }} 
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-101 shadow-[-20px_0_50px_rgba(0,0,0,0.1)] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b flex items-center justify-between bg-brand-navy text-white">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-brand-orange" />
                <h2 className="text-xl font-black uppercase tracking-tighter">Your Bag</h2>
              </div>
              <button 
                onClick={() => setCartOpen(false)} 
                className="hover:rotate-90 transition-transform cursor-pointer"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {!cart || cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                  <ShoppingBag size={60} strokeWidth={1} />
                  <p className="mt-4 font-bold uppercase tracking-widest text-xs">Your bag is empty</p>
                </div>
              ) : (
                // Explicitly typing 'item' as CartItem
                (cart as CartItem[]).map((item: CartItem) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 shrink-0 shadow-md border border-gray-100">
                      <img 
                        src={item.image} 
                        className="w-full h-full object-cover transition-transform group-hover:scale-110" 
                        alt={item.name} 
                      />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between">
                        <h3 className="font-black text-brand-navy leading-tight">{item.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id)} 
                          className="text-gray-300 hover:text-red-500 cursor-pointer transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-brand-orange font-bold text-sm">Rs. {item.price}</p>
                      
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border-2 border-gray-100 rounded-xl px-2 py-1 gap-4 bg-gray-50">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)} 
                            className="hover:text-brand-orange transition-colors cursor-pointer"
                          >
                            <Minus size={14} strokeWidth={3} />
                          </button>
                          <span className="font-black text-sm text-brand-navy">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)} 
                            className="hover:text-brand-orange transition-colors cursor-pointer"
                          >
                            <Plus size={14} strokeWidth={3} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart && cart.length > 0 && (
              <div className="p-8 border-t space-y-6 bg-gray-50">
                <div className="flex justify-between items-end">
                  <span className="text-gray-400 font-black uppercase text-[10px] tracking-widest leading-none">Subtotal</span>
                  <span className="text-3xl font-black text-brand-navy leading-none">
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </div>
                {/* MODIFIED: Wrapped button in Link and added close logic */}
                <Link href="/checkout" onClick={() => setCartOpen(false)}>
                  <button className="w-full bg-brand-orange text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm shadow-[0_20px_40px_rgba(255,87,34,0.3)] hover:scale-[1.02] active:scale-95 transition-all cursor-pointer">
                    Proceed to Checkout
                  </button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}