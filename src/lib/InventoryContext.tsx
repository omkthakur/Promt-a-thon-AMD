"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";
import DOMPurify from "dompurify";
import { Product } from "./types";
import { INITIAL_INVENTORY } from "./data";

interface InventoryContextType {
  inventory: Product[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  cartItems: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  addProduct: (product: Omit<Product, "id">) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
}

const InventoryContext = createContext<InventoryContextType | undefined>(undefined);

export const InventoryProvider = ({ children }: { children: ReactNode }) => {
  const [inventory, setInventory] = useState<Product[]>(INITIAL_INVENTORY);
  const [searchQuery, setSearchState] = useState("");
  const [cartItems, setCartItems] = useState<Product[]>([]);

  // Strict sanitization for search input
  const setSearchQuery = useCallback((query: string) => {
    const sanitized = typeof window !== "undefined" ? DOMPurify.sanitize(query) : query;
    setSearchState(sanitized);
  }, []);

  const addToCart = (product: Product) => setCartItems((prev) => [...prev, product]);
  const removeFromCart = (id: string) => setCartItems((prev) => prev.filter(p => p.id !== id));

  const addProduct = (product: Omit<Product, "id">) => {
    const sanitizedProduct: Product = {
      id: `p${Date.now()}`,
      name: DOMPurify.sanitize(product.name),
      price: product.price,
      category: DOMPurify.sanitize(product.category),
      smartTag: DOMPurify.sanitize(product.smartTag),
      inStock: product.inStock,
      location: DOMPurify.sanitize(product.location),
      fitScore: product.fitScore,
      description: DOMPurify.sanitize(product.description || ""),
      features: (product.features || []).map(f => DOMPurify.sanitize(f)),
      reviews: product.reviews || [],
      imageUrl: DOMPurify.sanitize(product.imageUrl || ""),
    };
    setInventory((prev) => [...prev, sanitizedProduct]);
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setInventory((prev) => prev.map((p) => {
      if (p.id !== id) return p;
      return {
        ...p,
        ...updates,
        name: updates.name ? DOMPurify.sanitize(updates.name) : p.name,
        category: updates.category ? DOMPurify.sanitize(updates.category) : p.category,
        imageUrl: updates.imageUrl ? DOMPurify.sanitize(updates.imageUrl) : p.imageUrl,
      };
    }));
  };

  const deleteProduct = (id: string) => {
    setInventory((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <InventoryContext.Provider value={{ 
      inventory, 
      searchQuery, 
      setSearchQuery, 
      cartItems, 
      addToCart, 
      removeFromCart, 
      addProduct, 
      updateProduct,
      deleteProduct 
    }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error("useInventory must be used within an InventoryProvider");
  }
  return context;
};
