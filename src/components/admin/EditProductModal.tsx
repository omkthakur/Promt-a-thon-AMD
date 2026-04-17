"use client";

import React, { useState, useEffect } from "react";
import { Product } from "@/lib/types";
import { useInventory } from "@/lib/InventoryContext";
import { X, Save, Image as ImageIcon, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

interface EditProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const EditProductModal = ({ product, isOpen, onClose }: EditProductModalProps) => {
  const { updateProduct } = useInventory();
  const [formData, setFormData] = useState<Partial<Product>>({});
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl || "",
      });
      setImageError(false);
    }
  }, [product]);

  if (!product) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProduct(product.id, formData);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-2xl glass rounded-3xl shadow-2xl border border-white/10 overflow-hidden"
          >
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <h2 className="text-xl font-bold flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-blue-400" />
                Edit Product Details
              </h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-8 space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Preview Section */}
                <div className="space-y-4">
                  <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Image Preview</label>
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 flex items-center justify-center group shadow-inner">
                    {formData.imageUrl && !imageError ? (
                      <Image 
                        src={formData.imageUrl} 
                        alt="Preview" 
                        fill 
                        className="object-cover transition-transform group-hover:scale-105"
                        onError={() => setImageError(true)}
                        unoptimized // Allow external URLs
                      />
                    ) : (
                      <div className="flex flex-col items-center gap-2 text-zinc-600">
                        <AlertCircle className="w-12 h-12 opacity-20" />
                        <span className="text-xs font-mono">Invalid or Broken Link</span>
                      </div>
                    )}
                  </div>
                  <p className="text-[10px] text-zinc-500 italic text-center">Live preview updates as you paste URL</p>
                </div>

                {/* Fields Section */}
                <div className="space-y-6">
                  <div>
                    <label htmlFor="edit-name" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Product Name</label>
                    <input 
                      id="edit-name"
                      type="text" 
                      value={formData.name || ""} 
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                      placeholder="e.g. Aero X-1 Thermal Jacket"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-price" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Price (₹)</label>
                    <input 
                      id="edit-price"
                      type="number" 
                      step="0.01"
                      value={formData.price || 0} 
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="edit-url" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Image URL</label>
                    <div className="relative">
                      <input 
                        id="edit-url"
                        type="text" 
                        value={formData.imageUrl || ""} 
                        onChange={(e) => {
                          setFormData({ ...formData, imageUrl: e.target.value });
                          setImageError(false);
                        }}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        placeholder="Paste image link here..."
                      />
                      <ImageIcon className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4 gap-4">
                <button 
                  type="button" 
                  onClick={onClose}
                  className="px-6 py-3 font-semibold text-zinc-400 hover:text-white transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-500/20 active:scale-95"
                >
                  <Save className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
