"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Navigation, Bike, ShoppingBag, ChevronDown, CheckCircle2, Loader2 } from 'lucide-react';

export default function LocationModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [isLocating, setIsLocating] = useState(false);
  
  const [selectedCity, setSelectedCity] = useState("");
  const [selectedSector, setSelectedSector] = useState("");
  const [isCityOpen, setIsCityOpen] = useState(false);
  const [isSectorOpen, setIsSectorOpen] = useState(false);

  const locations: Record<string, string[]> = {
    "Islamabad": ["E-7", "F-6", "F-7", "F-8", "F-10", "F-11", "G-6", "G-7", "G-8", "G-9", "G-10", "G-11", "G-13", "H-8", "I-8", "I-9", "I-10", "DHA Phase 1-6", "Bahria Enclave", "Bahria Town (Phase 1-6)", "Gulberg Greens", "B-17", "Top City"],
    "Rawalpindi": ["Saddar", "Satellite Town", "Westridge", "Bahria Phase 7", "Bahria Phase 8", "Chaklala Scheme 3", "PWD", "Gulrez", "Media Town", "Adyala Road", "Shamsabad"]
  };

  useEffect(() => {
    const savedLocation = localStorage.getItem('shaheen-location');
    if (!savedLocation) setIsOpen(true);
  }, []);

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(async (position) => {
      try {
        const { latitude, longitude } = position.coords;
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
        const data = await res.json();
        
        const address = data.address;
        const city = address.city || address.town || address.state || "";
        const suburb = address.suburb || address.neighbourhood || address.road || "";

        if (city.toLowerCase().includes("islamabad")) {
          setSelectedCity("Islamabad");
        } else if (city.toLowerCase().includes("rawalpindi")) {
          setSelectedCity("Rawalpindi");
        }
        
        setSelectedSector(suburb);
      } catch (error) {
        alert("Could not fetch exact address. Please select manually.");
      } finally {
        setIsLocating(false);
      }
    }, () => {
      alert("Location access denied.");
      setIsLocating(false);
    });
  };

  const handleSelect = () => {
    if (selectedCity && selectedSector) {
      const locationData = {
        city: selectedCity,
        sector: selectedSector,
        type: orderType
      };
      localStorage.setItem('shaheen-location', JSON.stringify(locationData));
      setIsOpen(false);
      window.dispatchEvent(new Event('storage'));
    }
  };

  const isFormValid = selectedCity !== "" && selectedSector !== "";

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-200 flex items-center justify-center p-6">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 bg-brand-navy/60 backdrop-blur-xl" />
          
          <motion.div initial={{ scale: 0.9, y: 20, opacity: 0 }} animate={{ scale: 1, y: 0, opacity: 1 }} className="relative w-full max-w-md bg-white rounded-[3rem] p-8 md:p-10 shadow-[0_50px_100px_rgba(0,0,0,0.4)] text-center overflow-visible border border-white/20">
            <div className="absolute top-0 left-10 right-10 h-1.5 bg-linear-to-r from-brand-orange to-brand-yellow rounded-b-full" />

            <div className="w-20 h-20 bg-brand-navy rounded-full mx-auto mb-6 flex items-center justify-center border-4 border-brand-orange shadow-xl relative">
                <span className="text-white font-black italic text-lg tracking-tighter">SF</span>
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-1 shadow-md"><CheckCircle2 size={16} className="text-brand-orange" /></div>
            </div>

            <h2 className="text-2xl font-black text-brand-navy tracking-tighter mb-8 uppercase">Select Order Type</h2>

            {/* FIXED: rounded-[1.5rem] -> rounded-3xl */}
            <div className="bg-gray-50 p-1.5 rounded-3xl flex mb-8 border border-gray-100 shadow-inner">
                <button onClick={() => setOrderType('delivery')} className={`flex-1 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${orderType === 'delivery' ? 'bg-brand-orange text-white shadow-lg scale-[1.02]' : 'text-gray-400 cursor-pointer'}`}><Bike size={16} /> Delivery</button>
                <button onClick={() => setOrderType('pickup')} className={`flex-1 py-3.5 rounded-2xl font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 ${orderType === 'pickup' ? 'bg-brand-orange text-white shadow-lg scale-[1.02]' : 'text-gray-400 cursor-pointer'}`}><ShoppingBag size={16} /> Pickup</button>
            </div>

            <div className="space-y-4">
                <button 
                  onClick={handleUseCurrentLocation}
                  disabled={isLocating}
                  className="w-full py-3.5 border-2 border-dashed border-brand-orange/30 text-brand-orange rounded-2xl font-black uppercase text-[9px] tracking-[0.3em] flex items-center justify-center gap-2 hover:bg-brand-orange hover:text-white transition-all duration-500 group cursor-pointer disabled:opacity-50"
                >
                    {isLocating ? <Loader2 className="animate-spin" size={14} /> : <Navigation size={14} className="group-hover:animate-pulse" />} 
                    {isLocating ? "Detecting..." : "Use Current Location"}
                </button>

                <div className="grid grid-cols-1 gap-4">
                    <div className="relative">
                        <div onClick={() => { setIsCityOpen(!isCityOpen); setIsSectorOpen(false); }} className={`w-full bg-gray-50 border-2 rounded-2xl pl-12 pr-10 py-4 font-bold text-sm text-brand-navy transition-all flex items-center cursor-pointer ${isCityOpen ? 'border-brand-orange bg-white shadow-lg' : 'border-gray-100'}`}>
                            <MapPin className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${selectedCity ? 'text-brand-orange' : 'text-gray-300'}`} size={18} />
                            {selectedCity || "Select City"}
                            <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 transition-transform duration-300 ${isCityOpen ? 'rotate-180 text-brand-orange' : 'text-gray-300'}`} size={18} />
                        </div>
                        <AnimatePresence>
                          {isCityOpen && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute bottom-full left-0 w-full bg-white mb-2 rounded-2xl shadow-3d border border-gray-100 z-50 max-h-48 overflow-y-auto p-2 space-y-1">
                                {["Islamabad", "Rawalpindi"].map((city) => (
                                  <div key={city} onClick={() => { setSelectedCity(city); setSelectedSector(""); setIsCityOpen(false); }} className="p-3 text-sm font-bold text-brand-navy hover:bg-brand-orange/10 hover:text-brand-orange rounded-xl transition-all cursor-pointer text-left flex justify-between items-center">{city} {selectedCity === city && <CheckCircle2 size={14} />}</div>
                                ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                    </div>

                    <div className={`relative ${!selectedCity ? 'opacity-40 pointer-events-none' : 'opacity-100'}`}>
                        <div onClick={() => setIsSectorOpen(!isSectorOpen)} className={`w-full bg-gray-50 border-2 rounded-2xl pl-12 pr-10 py-4 font-bold text-sm text-brand-navy transition-all flex items-center cursor-pointer ${isSectorOpen ? 'border-brand-orange bg-white shadow-lg' : 'border-gray-100'}`}>
                            <Navigation className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors ${selectedSector ? 'text-brand-orange' : 'text-gray-300'}`} size={18} />
                            <span className="truncate">{selectedSector || "Select Sector / Area"}</span>
                            <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 transition-transform duration-300 ${isSectorOpen ? 'rotate-180 text-brand-orange' : 'text-gray-300'}`} size={18} />
                        </div>
                        <AnimatePresence>
                          {isSectorOpen && (
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute bottom-full left-0 w-full bg-white mb-2 rounded-2xl shadow-3d border border-gray-100 z-50 max-h-60 overflow-y-auto p-2 space-y-1">
                                {selectedCity && locations[selectedCity].map((area) => (
                                  <div key={area} onClick={() => { setSelectedSector(area); setIsSectorOpen(false); }} className="p-3 text-sm font-bold text-brand-navy hover:bg-brand-orange/10 hover:text-brand-orange rounded-xl transition-all cursor-pointer text-left flex justify-between items-center">{area} {selectedSector === area && <CheckCircle2 size={14} />}</div>
                                ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                    </div>
                </div>

                <button onClick={handleSelect} disabled={!isFormValid} className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs mt-4 shadow-2xl transition-all duration-500 cursor-pointer flex items-center justify-center gap-2 ${isFormValid ? 'bg-brand-navy text-white hover:bg-brand-orange hover:-translate-y-1 active:scale-95' : 'bg-gray-100 text-gray-300 cursor-not-allowed opacity-50'}`}>Confirm Selection {isFormValid && <CheckCircle2 size={16} />}</button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}