"use client";

import React, { useState } from "react";
import { Search, Scan, ShoppingBag, X, User } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { useInventory } from "@/lib/InventoryContext";
import { formatINR } from "@/lib/formatters";

export const Header = () => {
  const { searchQuery, setSearchQuery, cartItems, removeFromCart } = useInventory();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartTotal = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-white/5 shadow-xl shadow-black/20">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-3 group" aria-label="AeroRetail Home">
          <div className="bg-blue-600 p-2 rounded-xl group-hover:rotate-12 transition-transform shadow-lg shadow-blue-500/20">
            <ShoppingBag className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">AERORETAIL</span>
        </Link>

        {/* Smart Search */}
        <div className="hidden md:flex flex-1 max-w-md mx-8 relative">
          <div className="relative w-full flex items-center group">
            <Search className="absolute left-4 w-4 h-4 text-zinc-500 group-focus-within:text-blue-400 transition-colors" />
            <input
              type="text"
              placeholder="Search via AI Retail Neural Link..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-12 pl-12 pr-24 rounded-2xl bg-zinc-950/50 border border-white/5 focus:outline-none focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500/50 transition-all text-sm font-medium"
              aria-label="Smart AI Search Bar"
            />
            <div className="absolute right-3 flex items-center space-x-2">
              <button 
                className="p-2 hover:bg-white/5 rounded-xl transition-all hover:scale-110 active:scale-95" 
                aria-label="Activate Visual Search Scan"
              >
                <Scan className="w-4 h-4 text-zinc-400" />
              </button>
              <kbd className="hidden lg:inline-flex h-6 items-center gap-1 rounded bg-zinc-900 border border-white/10 px-2 font-mono text-[10px] font-bold text-zinc-500">
                <span className="text-xs">⌘</span>K
              </kbd>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-2 sm:space-x-4">
          <Link 
            href="/admin" 
            className="hidden sm:flex items-center gap-2 text-xs font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors bg-white/5 px-4 py-2.5 rounded-xl border border-white/5 hover:border-white/10"
            aria-label="Access Store Operations Dashboard"
          >
            <User className="w-3.5 h-3.5" />
            Store Ops
          </Link>
          
          <div className="relative">
            <button 
              onClick={() => setIsCartOpen(!isCartOpen)}
              className="flex items-center gap-2 group text-xs font-black uppercase tracking-widest bg-white text-black px-6 py-2.5 rounded-xl transition-all hover:bg-zinc-200 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/50 shadow-lg shadow-black/20"
              aria-label={`Open shopping cart containing ${cartItems.length} products`}
              aria-expanded={isCartOpen}
              aria-haspopup="dialog"
            >
              Basket
              <span className="bg-black text-white px-2 py-0.5 rounded-md text-[10px] transition-all group-hover:scale-110">
                {cartItems.length}
              </span>
            </button>
            
            <AnimatePresence>
              {isCartOpen && (
                <div 
                  className="absolute right-0 mt-4 w-96 glass rounded-3xl shadow-[0_50px_100px_rgba(0,0,0,0.5)] border border-white/10 p-6 flex flex-col gap-6"
                  role="dialog"
                  aria-label="Shopping Cart Contents"
                >
                  <div className="flex justify-between items-center">
                    <h3 className="font-black text-lg tracking-tight uppercase">Current Session</h3>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="p-2 hover:bg-white/5 rounded-full transition-colors"
                      aria-label="Close Cart Viewer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {cartItems.length === 0 ? (
                    <div className="text-center py-12 space-y-4">
                      <div className="bg-zinc-950 w-16 h-16 rounded-full flex items-center justify-center mx-auto border border-white/5 opacity-50">
                        <ShoppingBag className="w-8 h-8 text-zinc-700" />
                      </div>
                      <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Inventory stack empty</p>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                      {cartItems.map((item, i) => (
                        <div key={`${item.id}-${i}`} className="flex justify-between items-center bg-white/5 border border-white/5 rounded-2xl p-4 group/item hover:bg-white/10 transition-colors">
                          <div className="flex flex-col flex-1 truncate pr-4">
                            <span className="font-bold text-sm text-zinc-100 truncate">{item.name}</span>
                            <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">{item.category}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="font-black text-sm text-blue-400">{formatINR(item.price)}</div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="p-2 hover:bg-red-500/20 text-red-500 rounded-xl transition-all opacity-40 group-hover/item:opacity-100"
                              aria-label={`Remove ${item.name} from cart`}
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {cartItems.length > 0 && (
                    <div className="space-y-6 pt-4 border-t border-white/10">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-black uppercase tracking-widest text-zinc-500">Gross Total</span>
                        <span className="text-2xl font-black text-white">{formatINR(cartTotal)}</span>
                      </div>
                      <button 
                        className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black uppercase tracking-[0.2em] text-xs hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-95 disabled:opacity-20"
                        disabled={cartItems.length === 0}
                        aria-label="Proceed to secure checkout session"
                      >
                        Initiate Checkout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </AnimatePresence>
          </div>
        </nav>
      </div>
    </header>
  );
};
