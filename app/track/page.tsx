"use client";
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { motion } from 'framer-motion';
import { Search, Package, ChefHat, Truck, CheckCircle2, MapPin, Phone, Loader2, AlertCircle } from 'lucide-react';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState("");
  const [orderData, setOrderData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setLoading(true);
    setError("");
    setOrderData(null);

    try {
      // Calling your Express Backend
      const response = await fetch(`http://localhost:5000/api/track/${orderId}`);
      const data = await response.json();

      if (response.ok) {
        setOrderData(data);
      } else {
        setError("Order ID not found. Please check and try again.");
      }
    } catch (err) {
      setError("Server is not responding. Ensure your backend is running.");
    } finally {
      setLoading(false);
    }
  };

  // Logic to determine step status based on Database 'status'
  const getStatusIndex = (status: string) => {
    const s = status?.toLowerCase();
    if (s === "delivered") return 3;
    if (s === "out for delivery") return 2;
    if (s === "preparing") return 1;
    return 0; // Default: Order Placed
  };

  const currentStep = orderData ? getStatusIndex(orderData.status) : 0;

  const steps = [
    { title: "Order Placed", desc: orderData ? new Date(orderData.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : "Pending", icon: Package },
    { title: "Preparing", desc: "In the Kitchen", icon: ChefHat },
    { title: "Out for Delivery", desc: "On the way", icon: Truck },
    { title: "Delivered", desc: "Enjoy your meal", icon: CheckCircle2 },
  ];

  return (
    <main className="bg-[#fcfcfc] min-h-screen">
      <Navbar />

      <section className="pt-40 pb-16 bg-brand-navy text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="relative z-10">
          <span className="text-brand-orange font-black tracking-[0.3em] text-[10px] uppercase">Real-time Updates</span>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mt-4">TRACK YOUR <span className="text-brand-orange">ORDER</span></h1>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 -mt-12 relative z-20 pb-32">
        {/* Search Card */}
        <div className="bg-white p-6 md:p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 mb-12">
          <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
              <input 
                required
                type="text" 
                value={orderId}
                onChange={(e) => setOrderId(e.target.value)}
                placeholder="Paste your Tracking ID here..." 
                className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-16 pr-6 py-5 outline-none focus:border-brand-orange transition-all font-bold text-brand-navy text-sm md:text-base"
              />
            </div>
            <button 
              disabled={loading}
              className="bg-brand-navy text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-brand-orange transition-all shadow-xl cursor-pointer flex items-center justify-center gap-3 disabled:opacity-50"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : "Track Status"}
            </button>
          </form>
          {error && (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} className="mt-6 flex items-center gap-2 text-red-500 font-bold text-xs bg-red-50 p-4 rounded-xl">
              <AlertCircle size={16} /> {error}
            </motion.div>
          )}
        </div>

        {orderData ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10">
            {/* Real-time Stepper */}
            <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border border-gray-100">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6">
                    <div>
                        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Live Tracking Enabled</p>
                        <h3 className="text-2xl md:text-3xl font-black text-brand-navy">Order Status: <span className="text-brand-orange uppercase italic">{orderData.status}</span></h3>
                    </div>
                    <div className="flex items-center gap-3 bg-green-50 text-green-600 px-5 py-2.5 rounded-full font-black text-[10px] uppercase tracking-widest">
                        <div className="w-2 h-2 bg-green-600 rounded-full animate-ping"></div>
                        On Schedule
                    </div>
                </div>

                <div className="relative flex flex-col md:flex-row justify-between gap-10 md:gap-4">
                    {/* The connector line */}
                    <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-50 -translate-y-1/2 hidden md:block"></div>
                    
                    {steps.map((step, index) => {
                        const isCompleted = index < currentStep;
                        const isCurrent = index === currentStep;

                        return (
                            <div key={index} className="relative z-10 flex flex-row md:flex-col items-center gap-6 md:gap-4 flex-1">
                                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-all duration-700 ${
                                    isCompleted || isCurrent ? 'bg-brand-orange text-white' : 'bg-white text-gray-200 border-2 border-gray-50'
                                } ${isCurrent ? 'ring-8 ring-brand-orange/10 scale-110' : ''}`}>
                                    <step.icon size={28} />
                                </div>
                                <div className="text-left md:text-center">
                                    <h4 className={`font-black text-[11px] md:text-xs uppercase tracking-widest ${isCompleted || isCurrent ? 'text-brand-navy' : 'text-gray-300'}`}>
                                        {step.title}
                                    </h4>
                                    <p className="text-[10px] font-bold text-gray-400 mt-1">{step.desc}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Dynamic Address & Support */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-gray-100">
                    <h4 className="font-black text-brand-navy uppercase text-[10px] tracking-widest border-b border-gray-50 pb-5 mb-8">Delivery Details</h4>
                    <div className="space-y-6">
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-brand-orange/5 rounded-xl text-brand-orange shrink-0"><MapPin size={20}/></div>
                            <div>
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Shipping Address</p>
                                <p className="text-brand-navy font-bold leading-relaxed">{orderData.address}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-brand-orange/5 rounded-xl text-brand-orange shrink-0"><Package size={20}/></div>
                            <div>
                                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Order For</p>
                                <p className="text-brand-navy font-bold leading-relaxed">{orderData.customer_name}</p>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col justify-center items-center text-center">
                    <div className="p-5 bg-brand-navy rounded-3xl text-white mb-6 shadow-2xl">
                        <Phone size={32} />
                    </div>
                    <h4 className="font-black text-brand-navy uppercase text-xs tracking-widest mb-2">Need Help?</h4>
                    <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-6">Our helpline is open 24/7</p>
                    <a href="tel:+923001234567" className="text-brand-orange font-black text-2xl hover:scale-105 transition-transform tracking-tight">+92 300 1234567</a>
                </div>
            </div>
          </motion.div>
        ) : !loading && (
          <div className="py-20 text-center space-y-6 opacity-30">
             <div className="relative inline-block">
                <Package size={100} className="text-brand-navy" strokeWidth={1} />
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="absolute -top-2 -right-2 w-8 h-8 border-4 border-dashed border-brand-orange rounded-full" />
             </div>
             <p className="font-black text-brand-navy uppercase tracking-[0.4em] text-xs">Enter ID to begin tracking</p>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}