"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Product } from "@/lib/types";
import { useInventory } from "@/lib/InventoryContext";
import { formatINR } from "@/lib/formatters";
import { Check, RefreshCcw, Star, Package, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProductCardProps {
  product: Product;
}

export const ProductCard = React.memo(({ product }: ProductCardProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useInventory();

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setIsModalOpen(true);
    }
  };

  return (
    <>
      <div 
        className="glass rounded-3xl overflow-hidden flex flex-col group relative transition-all hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] border border-white/5 active:scale-[0.98]"
        tabIndex={0}
        role="article"
        aria-label={`Product: ${product.name}, Price: ${formatINR(product.price)}`}
        onKeyDown={handleKeyDown}
      >
        <div className="relative w-full aspect-square bg-zinc-900/50">
          {(!product.imageUrl || imageError) ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-zinc-950/40 text-zinc-700">
              <Package className="w-12 h-12 mb-2 opacity-20" />
              <span className="text-[10px] font-bold tracking-widest uppercase">AeroRetail Genuine</span>
            </div>
          ) : (
            <Image 
              src={product.imageUrl} 
              alt={product.name} 
              fill 
              className="object-cover transition-transform duration-700 group-hover:scale-110"
              onError={() => setImageError(true)}
              priority={product.id === 'p1'}
              unoptimized={product.imageUrl.startsWith('http')}
            />
          )}
          
          <div className="absolute top-4 left-4 bg-blue-600/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold text-white shadow-xl flex items-center gap-1.5 border border-white/10 uppercase tracking-wider">
            <RefreshCcw className="w-3 h-3 animate-spin-slow" /> AI Grounded
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-500" />
        </div>

        <div className="p-6 flex flex-col flex-1 relative">
          <div className="flex justify-between items-start mb-3">
            <h3 className="font-bold text-xl leading-snug line-clamp-2 text-zinc-100">{product.name}</h3>
            <span className="font-black text-xl text-blue-400 shrink-0">{formatINR(product.price)}</span>
          </div>
          
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-5">{product.category}</p>
          
          <div className="mt-auto space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-400 bg-emerald-400/5 w-fit px-3 py-1.5 rounded-full border border-emerald-400/10 uppercase tracking-tighter">
              <Check className="w-3 h-3" /> {product.smartTag}
            </div>
            
            <button 
              className="w-full bg-white text-black font-black py-3.5 rounded-2xl hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group/btn focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50"
              onClick={() => setIsModalOpen(true)}
              aria-label={`Show detailed specifications for ${product.name}`}
            >
              Examine Specs
              <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-black/80 backdrop-blur-xl"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 30 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.9, y: 30 }} 
              className="relative w-full max-w-5xl glass rounded-[2.5rem] shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10 overflow-hidden max-h-[95vh] flex flex-col"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              <div className="flex-1 overflow-y-auto custom-scrollbar p-8 sm:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  {/* Left Column */}
                  <div className="space-y-8">
                    <div className="relative aspect-square rounded-[2rem] overflow-hidden bg-zinc-900 border border-white/5 shadow-2xl">
                      {(!product.imageUrl || imageError) ? (
                        <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-700">
                          <Package className="w-20 h-20 mb-4 opacity-10" />
                          <span className="font-black tracking-[0.3em] uppercase opacity-20">Aero Product High-Res Unavailable</span>
                        </div>
                      ) : (
                        <Image 
                          src={product.imageUrl} 
                          alt={product.name} 
                          fill 
                          className="object-cover"
                          unoptimized={product.imageUrl.startsWith('http')}
                        />
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between p-7 rounded-[2rem] bg-gradient-to-br from-blue-600/20 to-indigo-600/10 border border-blue-500/20 shadow-inner">
                      <div className="flex flex-col">
                        <span className="text-xs text-blue-400 font-black uppercase tracking-widest mb-2">Retail Intelligence Score</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-5xl font-black text-white">{product.fitScore}%</span>
                          <span className="text-sm font-bold text-blue-300 opacity-60">Confidence</span>
                        </div>
                      </div>
                      <div className="bg-blue-500/30 p-4 rounded-3xl shadow-lg border border-white/10">
                        <ShieldCheck className="w-10 h-10 text-blue-50" />
                      </div>
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-8 flex flex-col">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                         <span className="px-3 py-1 bg-zinc-800 text-zinc-400 rounded-full text-[10px] font-bold uppercase tracking-widest">{product.category}</span>
                         <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
                         <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest leading-none">SKU: {product.id}</span>
                      </div>
                      <h2 id="modal-title" className="text-4xl sm:text-5xl font-black leading-tight tracking-tighter text-white">{product.name}</h2>
                      <div className="text-3xl font-black text-blue-400 tracking-tight">{formatINR(product.price)}</div>
                    </div>

                    <p className="text-xl text-zinc-400 leading-relaxed font-medium line-clamp-4">
                      {product.description}
                    </p>

                    <div className="space-y-4">
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-zinc-600">Core Architecture</h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {product.features.map((feature, i) => (
                          <li key={i} className="flex items-center gap-4 text-zinc-300 text-sm font-semibold bg-white/5 px-4 py-3 rounded-2xl border border-white/5">
                            <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-auto p-5 rounded-2xl bg-zinc-950/50 border border-white/5">
                      <div className="text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500 mb-3">Inventory Telemetry</div>
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${product.inStock ? 'bg-emerald-500 animate-pulse' : 'bg-red-500'} shadow-lg`} />
                        <span className="font-bold text-lg text-white">
                          {product.inStock ? `Available at ${product.location}` : `Stock Depleted: Back-order Logic Active`}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Reviews */}
                {product.reviews.length > 0 && (
                  <div className="mt-16 space-y-8 border-t border-white/10 pt-12">
                    <h3 className="text-2xl font-black tracking-tight flex items-center gap-3">
                      Consumer Feedback Loop
                      <span className="text-xs font-bold text-zinc-500 bg-white/5 px-3 py-1 rounded-full">
                        N = {product.reviews.length}
                      </span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {product.reviews.map((review, i) => (
                        <div key={i} className="p-6 rounded-3xl bg-white/5 border border-white/5 space-y-4 hover:bg-white/[0.07] transition-colors group">
                          <div className="flex justify-between items-center">
                            <span className="font-black text-sm text-zinc-100 uppercase tracking-wider">{review.user}</span>
                            <div className="flex gap-1">
                              {[...Array(5)].map((_, starI) => (
                                <Star 
                                  key={starI} 
                                  className={`w-3.5 h-3.5 ${starI < review.rating ? 'text-blue-400 fill-blue-400' : 'text-zinc-800'}`} 
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-sm text-zinc-400 font-medium leading-relaxed italic group-hover:text-zinc-300 transition-colors">"{review.comment}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className="p-8 bg-zinc-950 border-t border-white/10 flex flex-col sm:flex-row justify-end gap-4 shrink-0 shadow-[-20px_0_40px_rgba(0,0,0,0.5)]">
                <button 
                  className="px-8 py-4 font-bold text-zinc-500 hover:text-white transition-colors tracking-widest uppercase text-xs"
                  onClick={() => setIsModalOpen(false)}
                  aria-label="Dismiss details and return to catalog"
                >
                  Terminate Viewer
                </button>
                <button 
                  className="px-10 py-4 font-black bg-blue-600 hover:bg-blue-700 text-white rounded-2xl transition-all hover:scale-105 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50 shadow-2xl shadow-blue-500/40 uppercase text-xs tracking-[0.2em]"
                  onClick={() => {
                    addToCart(product);
                    setIsModalOpen(false);
                  }}
                  aria-label={`Add ${product.name} to your secure shopping basket`}
                >
                  Inject into Cart
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
});

ProductCard.displayName = "ProductCard";

// Helper component for the score icon
function ShieldCheck({ className }: { className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width="24" height="24" viewBox="0 0 24 24" fill="none" 
      stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" 
      className={className}
    >
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}
