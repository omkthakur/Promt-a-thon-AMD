"use client";

import React from "react";
import { useInventory } from "@/lib/InventoryContext";

export const DemandHeatmap = () => {
  const { inventory } = useInventory();

  // Simple mock transformation of fitScore to bar height (0-100%)
  return (
    <div className="glass p-6 rounded-2xl w-full border border-white/5">
      <h3 className="text-xl font-bold mb-6 flex justify-between items-center text-red-50" aria-label="Demand Sensing Heatmap">
        <span>Demand Sensing Heatmap</span>
        <span className="text-xs px-2 py-1 bg-red-900/50 text-red-400 rounded border border-red-500/20">Live</span>
      </h3>
      
      <div className="flex h-48 items-end gap-2 sm:gap-4 overflow-x-auto pb-2">
        {inventory.map((item, idx) => {
          // Normalize height for chart
          const heightPercent = `${item.fitScore}%`;
          
          return (
            <div 
              key={item.id} 
              className="flex-1 min-w-[40px] h-full flex flex-col justify-end items-center gap-2 group cursor-crosshair"
              aria-label={`Demand for ${item.name} is ${item.fitScore}%`}
            >
              <div 
                className="w-full relative bg-blue-600/30 rounded-t-sm hover:bg-blue-500 transition-colors border border-blue-400/20"
                style={{ height: heightPercent }}
              >
                {/* Tooltip on hover */}
                <div className="absolute -top-10 left-1/2 -translate-x-1/2 glass px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity z-10 whitespace-nowrap pointer-events-none">
                  {item.fitScore}% Fit
                </div>
              </div>
              <span className="text-[10px] text-muted-foreground truncate w-full text-center" title={item.name}>
                {item.id.toUpperCase()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
