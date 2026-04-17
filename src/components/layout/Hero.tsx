import React from "react";
import * as motion from "framer-motion/client";

export const Hero = () => {
  return (
    <section className="relative w-full py-24 lg:py-32 overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Abstract background blobs for 3D effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-purple-900/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="container px-4 z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-gradient-3d">
            Retail, Reimagined.
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Experience the future of intelligent commerce with AI-driven sensing,
            bespoke recommendations, and seamless operations.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="flex items-center justify-center space-x-4"
        >
          <button className="bg-foreground text-background px-8 py-3 rounded-full font-semibold hover:bg-zinc-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            Shop Collection
          </button>
          <button className="glass text-foreground px-8 py-3 rounded-full font-semibold hover:bg-muted/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            View Analytics
          </button>
        </motion.div>
      </div>
    </section>
  );
};
