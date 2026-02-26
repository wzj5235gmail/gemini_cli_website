'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { useCartStore, Product } from '@/store/use-cart';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative overflow-hidden aspect-[3/4] mb-4 bg-[#F5F5F7] rounded-sm shadow-sm group-hover:shadow-md transition-shadow">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Quick Add Button */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={() => addItem(product)}
            className="bg-white text-black px-6 py-3 rounded-full flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 font-medium text-sm hover:bg-neutral-100 active:scale-95"
          >
            <ShoppingCart size={16} />
            Quick Add
          </button>
        </div>
      </div>

      <div className="flex flex-col space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-semibold text-neutral-800 tracking-tight">{product.name}</h3>
          <p className="text-sm font-medium text-neutral-600">${product.price}</p>
        </div>
        <p className="text-xs text-neutral-400 font-medium uppercase tracking-widest">{product.category}</p>
      </div>
    </motion.div>
  );
};

export default ProductCard;
