"use client";

import { motion } from "framer-motion";
import { Crown } from "lucide-react";

export type MenuItemData = {
  name: string;
  price: string;
  description?: string;
  premium?: boolean;
};

export default function MenuItem({ item }: { item: MenuItemData }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
      }}
      className="group flex flex-col py-6 border-b border-brand-green/30 hover:bg-charcoal-800/50 px-4 -mx-4 rounded-xl transition-all duration-300"
    >
      <div className="flex items-baseline gap-2 md:gap-4 w-full justify-between">
        {/* Name with optional Crown badge */}
        <h3 className="font-heading text-xl md:text-2xl font-bold flex items-center gap-2 text-off-white group-hover:text-brand-gold transition-colors whitespace-nowrap">
          {item.name}
          {item.premium && (
            <Crown
              className="w-5 h-5 text-brand-gold fill-brand-gold drop-shadow-[0_0_8px_rgba(244,180,26,0.6)] animate-pulse"
              aria-label="Premium Signature Item"
            />
          )}
        </h3>

        {/* Dotted spacer line */}
        <div className="flex-grow border-b-2 border-dotted border-charcoal-700/60 mx-1 md:mx-4 self-center shrink min-w-[20px]" />

        {/* Price */}
        <span className="font-body font-bold text-lg md:text-2xl text-brand-gold whitespace-nowrap tracking-wide">
          {item.price}
        </span>
      </div>
      
      {/* Description */}
      {item.description && (
        <p className="font-body text-sm md:text-base text-text-muted mt-2 max-w-[85%] leading-relaxed">
          {item.description}
        </p>
      )}
    </motion.div>
  );
}
