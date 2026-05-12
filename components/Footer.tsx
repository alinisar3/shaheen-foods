"use client";
import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from 'react-icons/fa';
import { Phone, Mail, MapPin, ChevronRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-white pt-24 pb-8 border-t-4 border-brand-orange">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
        
        {/* BRAND SECTION */}
        <div className="space-y-8">
          <div>
            <h2 className="text-3xl font-black italic tracking-tighter text-white">
              SHAHEEN<span className="text-brand-orange uppercase not-italic">Foods</span>
            </h2>
            <div className="w-12 h-1 bg-brand-orange mt-2"></div>
          </div>
          <p className="text-gray-300 text-sm leading-relaxed font-medium">
            The gold standard in home made food. Crafting authentic recipes with premium ingredients for modern Taste.
          </p>
          
          {/* 3D SOCIAL ICONS */}
          <div className="flex gap-4">
            {[ 
              { Icon: FaFacebookF, hoverBg: "hover:bg-[#1877F2]", shadow: "hover:shadow-[0_0_20px_rgba(24,119,242,0.5)]" },
              { Icon: FaInstagram, hoverBg: "hover:bg-[#E4405F]", shadow: "hover:shadow-[0_0_20px_rgba(228,64,95,0.5)]" },
              { Icon: FaTwitter, hoverBg: "hover:bg-[#1DA1F2]", shadow: "hover:shadow-[0_0_20px_rgba(29,161,242,0.5)]" },
              { Icon: FaYoutube, hoverBg: "hover:bg-[#FF0000]", shadow: "hover:shadow-[0_0_20px_rgba(255,0,0,0.5)]" }
            ].map((social, index) => (
              <a 
                key={index}
                href="#" 
                className={`bg-white/5 p-3 rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-2 group ${social.hoverBg} ${social.shadow}`}
              >
                <social.Icon className="text-white group-hover:scale-110" size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h4 className="mb-8 text-brand-yellow tracking-[0.2em] uppercase text-sm border-b border-white/10 pb-4 font-black">
            Our Menu
          </h4>
          <ul className="space-y-4">
            {['Premium Seekh Kabab', 'Crispy Nuggets', 'Zinger Fillets', 'Beef Shami'].map((item) => (
              <li key={item} className="group flex items-center gap-2 cursor-pointer">
                <ChevronRight size={14} className="text-brand-orange opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                <span className="text-gray-300 group-hover:text-brand-orange group-hover:translate-x-1 transition-all font-bold text-sm">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* SUPPORT LINKS */}
        <div>
          <h4 className="mb-8 text-brand-yellow tracking-[0.2em] uppercase text-sm border-b border-white/10 pb-4 font-black">
            Support
          </h4>
          <ul className="space-y-4">
            {['About Shaheen', 'Quality Assurance', 'Store Locator', 'Privacy Policy'].map((item) => (
              <li key={item} className="group flex items-center gap-2 cursor-pointer">
                <ChevronRight size={14} className="text-brand-orange opacity-0 group-hover:opacity-100 -ml-4 group-hover:ml-0 transition-all" />
                <span className="text-gray-300 group-hover:text-brand-orange group-hover:translate-x-1 transition-all font-bold text-sm">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* CONTACT INFO */}
        <div>
          <h4 className="mb-8 text-brand-yellow tracking-[0.2em] uppercase text-sm border-b border-white/10 pb-4 font-black">
            Contact Info
          </h4>
          <div className="space-y-6">
            <div className="flex items-start gap-4 group cursor-pointer">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 group-hover:bg-brand-orange transition-all">
                <MapPin size={18} className="text-brand-orange group-hover:text-white" />
              </div>
              <p className="text-gray-300 text-sm leading-snug group-hover:text-white transition-colors">
                PHA, G-10/2,<br/> Islamabad, Pakistan
              </p>
            </div>
            
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 group-hover:bg-brand-orange transition-all">
                <Phone size={18} className="text-brand-orange group-hover:text-white" />
              </div>
              <p className="text-gray-300 text-sm font-black group-hover:text-white transition-colors tracking-tight">
                +92 300 1234567
              </p>
            </div>

            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="bg-white/5 p-3 rounded-xl border border-white/10 group-hover:bg-brand-orange transition-all">
                <Mail size={18} className="text-brand-orange group-hover:text-white" />
              </div>
              <p className="text-gray-300 text-sm font-black group-hover:text-white transition-colors underline decoration-brand-orange/30">
                info@shaheenfoods.pk
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] text-gray-500 tracking-[0.4em] uppercase font-black text-center">
          © 2025 SHAHEEN FOODS INTERNATIONAL. ALL RIGHTS RESERVED.
        </p>
        <div className="flex gap-8 text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">
            <a href="#" className="hover:text-brand-orange transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-orange transition-colors">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}