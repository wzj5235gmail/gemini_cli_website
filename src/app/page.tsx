'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Featured Collection Section */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4 md:space-y-0">
          <div className="max-w-xl">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-neutral-500 mb-4 inline-block">
              Shop All
            </span>
            <h2 className="text-4xl font-bold tracking-tight text-neutral-900 leading-tight">
              Featured Pieces for <br /> Modern Living.
            </h2>
          </div>
          <div className="flex space-x-6 text-sm font-semibold uppercase tracking-widest text-neutral-400">
            <button className="text-black underline underline-offset-8">All Products</button>
            <button className="hover:text-black transition-colors">Best Sellers</button>
            <button className="hover:text-black transition-colors">New Arrivals</button>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-12 lg:gap-20">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Collection Callout */}
        <div className="mt-32 relative h-[500px] overflow-hidden rounded-sm group">
          <img 
            src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2000&auto=format&fit=crop" 
            alt="Collection Callout"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center text-center px-6">
            <div className="max-w-2xl">
              <h3 className="text-white text-4xl md:text-6xl font-bold tracking-tight mb-8">
                Timeless Aesthetics. <br /> Built for a Lifetime.
              </h3>
              <button className="bg-white text-black px-12 py-5 rounded-full font-bold hover:bg-neutral-100 transition-all uppercase tracking-widest text-sm shadow-xl">
                Explore The Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-50 py-24 px-6 border-t border-neutral-100">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8">
          <div className="col-span-1 md:col-span-1">
            <div className="text-2xl font-bold tracking-tighter uppercase mb-6">
              Lumina
            </div>
            <p className="text-sm text-neutral-500 font-medium leading-relaxed">
              Premium home decor and lifestyle essentials for the modern minimalist. 
              Elevate your daily living with curated pieces.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-neutral-900">Shop</h4>
            <ul className="space-y-4 text-sm text-neutral-500 font-medium">
              <li><a href="#" className="hover:text-black transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Home Decor</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Furniture</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-neutral-900">Support</h4>
            <ul className="space-y-4 text-sm text-neutral-500 font-medium">
              <li><a href="#" className="hover:text-black transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-black transition-colors">FAQs</a></li>
              <li><a href="#" className="hover:text-black transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] mb-8 text-neutral-900">Newsletter</h4>
            <p className="text-sm text-neutral-500 font-medium mb-6">
              Sign up for exclusive offers and design inspiration.
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white border border-neutral-200 px-4 py-3 text-sm rounded-sm focus:outline-none focus:border-black transition-colors flex-grow" 
              />
              <button className="bg-black text-white px-6 py-3 rounded-sm text-sm font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-neutral-400 font-medium">
            © 2026 LUMINA DESIGN STUDIO. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8 text-xs text-neutral-400 font-medium">
            <a href="#" className="hover:text-black transition-colors">Instagram</a>
            <a href="#" className="hover:text-black transition-colors">Pinterest</a>
            <a href="#" className="hover:text-black transition-colors">Twitter</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
