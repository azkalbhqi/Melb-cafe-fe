"use client";
import { motion } from "framer-motion";

export default function MenuPage() {
  return (
    <main className="min-h-screen bg-[#1e1b6d] text-white pt-32 pb-20 px-6 md:px-16 selection:bg-white selection:text-black">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-20">
        <span className="text-[10px] font-mono tracking-[0.6em] text-white/40 uppercase block mb-4">
          Manifest // Current Selection
        </span>
        <h1 className="text-6xl md:text-8xl font-serif italic tracking-tighter">The Menu</h1>
      </div>

      {/* Menu Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
        
        {/* CARD 01: THE SIGNATURE */}
        <div className="bg-[#1e1b6d] p-8 group hover:bg-white transition-all duration-500 cursor-default">
          <div className="flex justify-between items-start mb-12">
            <span className="text-[10px] font-mono text-white/40 group-hover:text-black/40">FLIGHT ML001</span>
            <span className="text-xl font-serif italic group-hover:text-black">$4.50</span>
          </div>
          <h3 className="text-3xl font-serif italic mb-4 group-hover:text-black">MELB Montblanc</h3>
          <p className="text-sm text-gray-400 group-hover:text-black/70 leading-relaxed font-light mb-8">
            Our signature layered cold brew. Snow-capped milk foam over a 12-hour 
            precisely dialed espresso concentrate. 
          </p>
          <div className="text-[9px] font-mono tracking-widest uppercase text-white/20 group-hover:text-black/20">
            Notes: Creamy / Velvet / Rich
          </div>
        </div>

        {/* CARD 02: BLACK FLIGHT */}
        <div className="bg-[#1e1b6d] p-8 group hover:bg-white transition-all duration-500 cursor-default">
          <div className="flex justify-between items-start mb-12">
            <span className="text-[10px] font-mono text-white/40 group-hover:text-black/40">FLIGHT ML002</span>
            <span className="text-xl font-serif italic group-hover:text-black">$4.00</span>
          </div>
          <h3 className="text-3xl font-serif italic mb-4 group-hover:text-black">Laneway Black</h3>
          <p className="text-sm text-gray-400 group-hover:text-black/70 leading-relaxed font-light mb-8">
            Pure Melbourne standards. Triple-filtered cold extraction using 
            single-origin beans for a crisp, floral finish.
          </p>
          <div className="text-[9px] font-mono tracking-widest uppercase text-white/20 group-hover:text-black/20">
            Notes: Citrus / Berry / Clarity
          </div>
        </div>

        {/* CARD 03: PORTABLE SPECIALTY */}
        <div className="bg-[#1e1b6d] p-8 group hover:bg-white transition-all duration-500 cursor-default">
          <div className="flex justify-between items-start mb-12">
            <span className="text-[10px] font-mono text-white/40 group-hover:text-black/40">FLIGHT ML003</span>
            <span className="text-xl font-serif italic group-hover:text-black">$5.00</span>
          </div>
          <h3 className="text-3xl font-serif italic mb-4 group-hover:text-black">Surabaya Gold</h3>
          <p className="text-sm text-gray-400 group-hover:text-black/70 leading-relaxed font-light mb-8">
            A localized blend featuring premium Indonesian beans. Bold, 
            earthy, and perfectly suited for the Surabaya heat.
          </p>
          <div className="text-[9px] font-mono tracking-widest uppercase text-white/20 group-hover:text-black/20">
            Notes: Chocolate / Spice / Bold
          </div>
        </div>

      </div>
    </main>
  );
}