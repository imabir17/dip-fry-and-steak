"use client";

import { motion } from "framer-motion";
import { Clock, MapPin, Phone, Star } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const ALL_DAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

export default function InfoFooter() {
  const [currentDay, setCurrentDay] = useState<string>("");

  useEffect(() => {
    setCurrentDay(ALL_DAYS[new Date().getDay()]);
  }, []);

  return (
    <section className="bg-charcoal-800 py-16 px-4 w-full relative overflow-hidden">
      {/* Decorative top border */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-brand-green/10 via-brand-gold/80 to-brand-green/10" />

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-12 relative z-10">
        {/* Left Column: Details */}
        <motion.div
           initial={{ opacity: 0, x: -30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="flex flex-col space-y-8"
        >
          <h2 className="text-3xl font-heading font-black text-brand-gold flex items-center gap-3">
             Find Us
             <div className="flex-grow h-px bg-charcoal-700 ml-4 max-w-[150px]" />
          </h2>

          <div className="flex items-start gap-4 text-off-white font-body group">
            <div className="bg-charcoal-700/50 p-3 rounded-full group-hover:bg-brand-orange/20 transition-colors">
              <MapPin className="text-brand-orange w-6 h-6 shrink-0" />
            </div>
            <p className="text-lg leading-relaxed mt-1">
              House 05, Level 02, Sector 03, Road,<br />
              15 Rabindra Sarani, Dhaka 1230
            </p>
          </div>

          <div className="flex items-center gap-4 text-off-white font-body group">
            <div className="bg-charcoal-700/50 p-3 rounded-full group-hover:bg-brand-gold/20 transition-colors">
              <Phone className="text-brand-gold w-6 h-6 shrink-0" />
            </div>
            <p className="text-lg">01730-393192</p>
          </div>

          <div className="inline-flex items-center gap-2 bg-brand-green/10 border border-brand-green/30 text-off-white font-bold px-5 py-3 rounded-lg self-start shadow-sm mt-4 backdrop-blur-sm group">
            <Star className="w-5 h-5 text-brand-gold fill-brand-gold group-hover:animate-spin-slow transition-transform" />
            Private Dining Room Available
          </div>
        </motion.div>

        {/* Right Column: Hours */}
        <motion.div
           initial={{ opacity: 0, x: 30 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="flex flex-col space-y-6"
        >
          <h2 className="text-3xl font-heading font-black text-brand-gold flex items-center gap-3">
            <Clock className="w-7 h-7" /> Hours
            <div className="flex-grow h-px bg-charcoal-700 ml-4 max-w-[150px]" />
          </h2>

          <div className="bg-charcoal-900/50 rounded-xl p-6 border border-charcoal-700/50 shadow-inner">
            <ul className="flex flex-col space-y-3 font-body text-[15px] md:text-base">
              {ALL_DAYS.map((day) => {
                const isToday = currentDay === day;
                return (
                  <li 
                    key={day}
                    className={cn(
                      "flex justify-between items-center py-2 px-3 rounded-lg transition-colors border-b border-charcoal-700/30 last:border-b-0",
                      isToday ? "bg-brand-gold/10 border border-brand-gold/30 text-brand-gold" : "text-off-white/80 hover:text-off-white"
                    )}
                  >
                    <span className="font-bold flex items-center gap-2">
                      {day} {isToday && <span className="text-[10px] tracking-widest uppercase bg-brand-gold text-charcoal-900 px-2 py-0.5 rounded-sm font-black">Today</span>}
                    </span>
                    <span className={cn("font-medium", isToday ? "text-off-white" : "")}>
                      12:00 PM – 11:00 PM
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <p className="text-center font-body text-sm text-text-muted italic opacity-80 pt-2">
            Walk-ins welcome. Calling ahead is recommended for large groups.
          </p>
        </motion.div>
      </div>

      <div className="mt-16 text-center font-body text-xs text-text-muted/50 w-full pt-8 border-t border-charcoal-700/30">
        &copy; {new Date().getFullYear()} DIP FRY AND STEAK. All rights reserved.
      </div>
    </section>
  );
}
