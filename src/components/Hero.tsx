'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#F5F5F7]">
      {/* Background Text Decor */}
      <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none">
        <h1 className="text-[20vw] font-bold text-neutral-200/50 uppercase tracking-tighter leading-none">
          Lumina
        </h1>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.3em] text-neutral-500 mb-6">
            Season Collection 2026
          </span>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tight mb-8 text-neutral-900">
            Elevate Your <br /> 
            <span className="italic font-serif font-light text-neutral-600">Daily Living.</span>
          </h2>
          <p className="max-w-xl mx-auto text-lg text-neutral-500 mb-10 font-medium">
            Curated pieces that blend timeless aesthetics with modern functionality. 
            Crafted for the discerning minimalist.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-black text-white px-10 py-4 rounded-full font-semibold hover:bg-neutral-800 transition-all flex items-center gap-2 group">
              Shop Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-transparent border border-neutral-300 px-10 py-4 rounded-full font-semibold hover:bg-white transition-all">
              Our Story
            </button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-neutral-400"
      >
        <div className="w-px h-12 bg-neutral-300 mx-auto" />
      </motion.div>
    </section>
  );
};

export default Hero;
