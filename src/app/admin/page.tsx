"use client";

import React, { useState } from "react";
import { DemandHeatmap } from "@/components/admin/DemandHeatmap";
import { EditProductModal } from "@/components/admin/EditProductModal";
import { useInventory } from "@/lib/InventoryContext";
import { formatINR } from "@/lib/formatters";
import { PlusCircle, Trash2, Edit3, ShieldCheck } from "lucide-react";
import { Product } from "@/lib/types";

export default function AdminPage() {
  const { inventory, addProduct, deleteProduct } = useInventory();
  
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState("Apparel");
  
  // Super-User Edit State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newPrice) return;
    
    addProduct({
      name: newName,
      price: parseFloat(newPrice) || 0,
      category: newCategory,
      smartTag: "Newly Added",
      inStock: true,
      location: "HQ Warehouse",
      fitScore: Math.floor(Math.random() * 40) + 60,
      description: "Added via Admin Operations.",
      features: ["Standard quality check passed"],
      reviews: [],
      imageUrl: "", // Starts empty, can be edited later
    });
    
    setNewName("");
    setNewPrice("");
  };

  const openEditModal = (product: Product) => {
    setEditingProduct(product);
    setIsEditModalOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Store Operations</h1>
          <p className="text-muted-foreground mt-1">Manage your global inventory and demand sensing.</p>
        </div>
        <div className="bg-blue-600/10 border border-blue-500/20 px-4 py-2 rounded-full flex items-center gap-2 text-blue-400 text-sm font-semibold">
          <ShieldCheck className="w-4 h-4" /> Super-User Access Active
        </div>
      </div>
      
      <div className="mb-12">
        <DemandHeatmap />
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass p-6 rounded-2xl border border-white/5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-600/50" />
          <h2 className="text-2xl font-bold mb-6">Inventory Management</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-muted-foreground text-xs font-bold uppercase tracking-wider">
                  <th className="pb-4 px-2">ID</th>
                  <th className="pb-4 px-2">Name</th>
                  <th className="pb-4 px-2">Price</th>
                  <th className="pb-4 px-2">StockStatus</th>
                  <th className="pb-4 px-2 text-right">Menu Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map(item => (
                  <tr key={item.id} className="border-b border-white/5 hover:bg-white/5 transition-colors group">
                    <td className="py-4 px-2 text-[10px] font-mono opacity-50">{item.id}</td>
                    <td className="py-4 px-2 font-medium">{item.name}</td>
                    <td className="py-4 px-2 font-semibold text-blue-400">{formatINR(item.price)}</td>
                    <td className="py-4 px-2">
                       <span className={`px-2 py-1 rounded-md text-[10px] uppercase font-bold tracking-tight ${item.inStock ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'}`}>
                        {item.inStock ? "Live" : "Out"}
                      </span>
                    </td>
                    <td className="py-4 px-2 text-right">
                      <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => openEditModal(item)}
                          className="p-2 hover:bg-white/10 text-white rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                          aria-label={`Edit ${item.name}`}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => deleteProduct(item.id)}
                          className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                          aria-label={`Delete ${item.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="glass p-6 rounded-2xl border border-white/5 h-fit">
          <h2 className="text-xl font-bold mb-6">Catalog Onboarding</h2>
          <form onSubmit={handleAdd} className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Product Identity</label>
              <input 
                id="name"
                type="text" 
                value={newName} 
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                placeholder="Product title"
                required
              />
            </div>
            <div>
              <label htmlFor="price" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Unit Price (INR)</label>
              <input 
                id="price"
                type="number" 
                step="0.01"
                value={newPrice} 
                onChange={(e) => setNewPrice(e.target.value)}
                className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
                placeholder="0.00"
                required
              />
            </div>
            <div>
              <label htmlFor="category" className="block text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Inventory Segment</label>
              <div className="relative">
                <select 
                  id="category"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none transition-all cursor-pointer"
                >
                  <option value="Apparel">Apparel</option>
                  <option value="Footwear">Footwear</option>
                  <option value="Accessories">Accessories</option>
                  <option value="Equipment">Equipment</option>
                </select>
                <PlusCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 pointer-events-none" />
              </div>
            </div>
            <button 
              type="submit"
              className="w-full mt-6 bg-foreground text-background font-bold py-3 rounded-xl flex justify-center items-center gap-2 hover:bg-zinc-200 transition-all active:scale-95 shadow-lg"
            >
              Confirm Selection
            </button>
          </form>
        </div>
      </div>

      {/* Super-User Modals */}
      <EditProductModal 
        product={editingProduct}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />
    </div>
  );
}
