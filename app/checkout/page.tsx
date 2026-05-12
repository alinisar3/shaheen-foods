"use client";
import { useState, useEffect } from "react"; 
import { useCart } from "@/app/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { User, Phone, MapPin, CreditCard, ShoppingBag, ArrowRight, Truck, CheckCircle2, Copy, Check } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface CartItem {
  id: number;
  name: string;
  price: string;
  image: string;
  quantity: number;
}

export default function CheckoutPage() {
  const { cart, cartCount, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "card">("cod");
  
  // FORM & MODAL STATES
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState(""); // This is now handled by useEffect
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [copied, setCopied] = useState(false);

  // --- FUNCTIONAL: AUTO-FILL ADDRESS FROM MODAL ---
  useEffect(() => {
    const rawLocation = localStorage.getItem('shaheen-location');
    if (rawLocation) {
      try {
        const loc = JSON.parse(rawLocation);
        // Pre-fill the address field with formatted selection from Modal
        setAddress(`${loc.sector}, ${loc.city}`);
      } catch (e) {
        setAddress("");
      }
    }
  }, []);

  const subtotal = (cart as CartItem[]).reduce((acc: number, item: CartItem) => {
    const price = parseInt(item.price.replace(/,/g, ""));
    return acc + price * item.quantity;
  }, 0);

  const deliveryCharges = 150;
  const total = subtotal + deliveryCharges;

  // COPY ID LOGIC
  const copyToClipboard = () => {
    navigator.clipboard.writeText(orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // PLACE ORDER LOGIC
  const placeOrder = async () => {
    if (!name || !phone || !address) {
      alert("Please fill in all your details.");
      return;
    }

    setLoading(true);
    const orderData = {
      name,
      phone,
      address,
      items: cart,
      total,
      location: localStorage.getItem('shaheen-location') || "General Area", 
      type: paymentMethod === "cod" ? "Delivery (COD)" : "Card Payment"
    };

    try {
      const response = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();
      if (result.success) {
        setOrderId(result.orderId);
        setShowSuccess(true);
        
        // AUTOMATIC REFRESH LOGIC
        setName("");
        setPhone("");
        setAddress("");
        if (clearCart) clearCart();
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server error. Is your Express server running?");
    } finally {
      setLoading(false);
    }
  };

  if (cartCount === 0 && !showSuccess) {
    return (
      <main className="bg-white min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex flex-col items-center justify-center space-y-6 text-center px-6">
          <ShoppingBag size={80} className="text-gray-100" />
          <h2 className="text-4xl font-black text-brand-navy tracking-tighter">Your bag is empty</h2>
          <Link href="/products">
            <button className="bg-brand-orange text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs cursor-pointer hover:scale-105 transition-all">Explore Menu</button>
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="bg-[#fcfcfc] min-h-screen">
      <Navbar />

      <AnimatePresence>
        {showSuccess && (
          <div className="fixed inset-0 z-200 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-[#0a1120]/80 backdrop-blur-md" 
            />
            
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              className="relative bg-white w-full max-w-md rounded-[2.5rem] p-8 md:p-10 text-center shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-orange" />
              
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                 <CheckCircle2 size={45} className="text-green-500 animate-bounce" />
              </div>

              <h2 className="text-3xl font-black text-brand-navy tracking-tighter leading-none mb-3">ORDER PLACED!</h2>
              <p className="text-gray-500 text-sm font-medium mb-8 px-4">Your feast is being prepared with home-made love.</p>

              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5 mb-8 text-left">
                <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest block mb-2">Tracking ID</span>
                <div className="flex items-center justify-between gap-3">
                    <code className="text-brand-navy font-bold text-xs truncate">{orderId}</code>
                    <button 
                        onClick={copyToClipboard}
                        className="shrink-0 bg-brand-navy text-white p-2.5 rounded-lg hover:bg-brand-orange transition-all cursor-pointer"
                    >
                        {copied ? <Check size={14} strokeWidth={3} /> : <Copy size={14} />}
                    </button>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <Link href="/track">
                    <button className="w-full bg-brand-orange text-white py-4 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg hover:scale-[1.02] transition-all cursor-pointer">
                        Track Order Status
                    </button>
                </Link>
                <Link href="/">
                    <button className="w-full bg-brand-navy text-white py-4 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all cursor-pointer hover:bg-slate-800">
                        Back to Home
                    </button>
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="pt-40 pb-24 max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="flex-1 space-y-12">
            <header>
              <h1 className="text-5xl font-black text-brand-navy tracking-tighter uppercase">Checkout</h1>
              <p className="text-gray-400 font-medium mt-2 tracking-widest uppercase text-[10px]">Secure & Fast Home Delivery</p>
            </header>

            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="bg-white p-10 rounded-4xl shadow-xl border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-brand-navy flex items-center gap-3">
                  <User className="text-brand-orange" size={24} /> Personal Information
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input required type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 outline-hidden focus:border-brand-orange focus:bg-white transition-all font-bold text-brand-navy" />
                  <input required type="tel" placeholder="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 outline-hidden focus:border-brand-orange focus:bg-white transition-all font-bold text-brand-navy" />
                </div>
              </div>

              <div className="bg-white p-10 rounded-4xl shadow-xl border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-brand-navy flex items-center gap-3">
                  <MapPin className="text-brand-orange" size={24} /> Shipping Address
                </h3>
                <textarea required rows={3} placeholder="Complete Address (House #, Street, Area...)" value={address} onChange={(e) => setAddress(e.target.value)} className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-6 py-4 outline-hidden focus:border-brand-orange focus:bg-white transition-all font-bold text-brand-navy resize-none" />
              </div>

              <div className="bg-white p-10 rounded-4xl shadow-xl border border-gray-100 space-y-6">
                <h3 className="text-xl font-black text-brand-navy flex items-center gap-3">
                  <CreditCard className="text-brand-orange" size={24} /> Payment Method
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div onClick={() => setPaymentMethod("cod")} className={`p-6 border-2 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${paymentMethod === "cod" ? "border-brand-orange bg-brand-orange/5" : "border-gray-100 hover:border-gray-200"}`}>
                    <div className="flex items-center gap-4">
                      <Truck className={paymentMethod === "cod" ? "text-brand-orange" : "text-gray-400"} size={20} />
                      <span className="font-black text-brand-navy uppercase tracking-widest text-[10px]">Cash on Delivery</span>
                    </div>
                    {paymentMethod === "cod" ? <div className="w-6 h-6 rounded-full bg-brand-orange flex items-center justify-center text-white scale-110 transition-transform"><Check size={14} strokeWidth={4} /></div> : <div className="w-6 h-6 rounded-full border-2 border-gray-200" />}
                  </div>

                  <div onClick={() => setPaymentMethod("card")} className={`p-6 border-2 rounded-2xl flex items-center justify-between cursor-pointer transition-all ${paymentMethod === "card" ? "border-brand-orange bg-brand-orange/5" : "border-gray-100 hover:border-gray-200"}`}>
                    <div className="flex items-center gap-4">
                      <CreditCard className={paymentMethod === "card" ? "text-brand-orange" : "text-gray-400"} size={20} />
                      <span className="font-black text-brand-navy uppercase tracking-widest text-[10px]">Credit / Debit Card</span>
                    </div>
                    {paymentMethod === "card" ? <div className="w-6 h-6 rounded-full bg-brand-orange flex items-center justify-center text-white scale-110 transition-transform"><Check size={14} strokeWidth={4} /></div> : <div className="w-6 h-6 rounded-full border-2 border-gray-200" />}
                  </div>
                </div>
              </div>
            </form>
          </div>

          <div className="lg:w-100">
            <div className="bg-brand-navy text-white p-10 rounded-4xl shadow-2xl sticky top-32 space-y-8 overflow-hidden">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-brand-orange/10 rounded-full blur-3xl" />
              <h3 className="text-2xl font-black uppercase tracking-tighter relative z-10">Order Summary</h3>
              <div className="space-y-4 max-h-75 overflow-y-auto pr-2 relative z-10">
                {(cart as CartItem[]).map((item: CartItem) => (
                  <div key={item.id} className="flex justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-white/10">
                        <img src={item.image} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs font-black leading-none">{item.name}</p>
                        <p className="text-[10px] text-gray-400 mt-1 font-bold">Qty: {item.quantity}</p>
                      </div>
                    </div>
                    <span className="text-xs font-black whitespace-nowrap">Rs.{item.price}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-6 space-y-3 relative z-10">
                <div className="flex justify-between text-xs text-gray-400 font-bold uppercase tracking-widest">
                  <span>Subtotal</span>
                  <span>Rs. {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-xs text-gray-400 font-bold uppercase tracking-widest">
                  <span>Delivery</span>
                  <span>Rs. {deliveryCharges}</span>
                </div>
                <div className="flex justify-between items-end pt-4 border-t border-white/5">
                  <span className="text-sm font-black uppercase tracking-widest text-brand-orange">Total</span>
                  <span className="text-4xl font-black">Rs. {total.toLocaleString()}</span>
                </div>
              </div>
              <button 
                disabled={loading}
                onClick={placeOrder}
                className="w-full bg-brand-orange text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs shadow-2xl hover:scale-[1.03] transition-all cursor-pointer flex items-center justify-center gap-3 active:scale-95 disabled:opacity-50"
              >
                {loading ? "Processing..." : "Place Royal Order"} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}