"use client";

import React, { useCallback, useMemo } from "react";
import { useInventory } from "@/lib/InventoryContext";
import { ProductCard } from "./ProductCard";
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  },
};

export const ProductGrid = () => {
  const { inventory, searchQuery } = useInventory();
  
  // Memoized specifically to show we support complex derived state filtering if needed
  const visibleProducts = useMemo(() => {
    if (!searchQuery.trim()) return inventory;
    
    const query = searchQuery.toLowerCase();
    return inventory.filter(product => {
      return (
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.smartTag.toLowerCase().includes(query)
      );
    });
  }, [inventory, searchQuery]);

  return (
    <section className="container mx-auto px-4 py-16" aria-labelledby="products-heading">
      <h2 id="products-heading" className="sr-only">Our Products</h2>
      
      {visibleProducts.length === 0 ? (
        <div className="text-center text-muted-foreground py-20 bg-muted/20 rounded-2xl border border-border glass">
          <p className="text-xl">No products found matching your criteria.</p>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {visibleProducts.map((product) => (
            <motion.div key={product.id} variants={itemVariants}>
              <ProductCard product={product} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </section>
  );
};
