"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const scrollToMenu = () => {
    const menuSection = document.getElementById("menu");
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Parallax */}
      <motion.div style={{ y, opacity }} className="absolute inset-0 z-0 w-full h-full">
        <Image
          src="/hero-bg.png"
          alt="Sizzling Premium Steak"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal-900/60 via-charcoal-900/70 to-charcoal-900 z-10" />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          {/* Logo / Title */}
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-brand-gold drop-shadow-lg mb-4">
            DIP FRY & <span className="text-brand-orange">STEAK</span>
          </h1>
          
          <div className="w-24 h-1 bg-brand-green mb-8 rounded-full" />

          {/* Tagline */}
          <p className="font-body text-lg md:text-2xl text-off-white/90 font-light max-w-2xl leading-relaxed mb-12 drop-shadow">
            Premium Texas-style steakhouse in Dhaka. Serving bold flavors and perfectly grilled steaks—right here in Uttara.
          </p>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToMenu}
            className="group flex items-center gap-2 bg-gradient-to-r from-brand-gold to-brand-orange text-charcoal-900 font-bold px-8 py-4 rounded-full text-lg shadow-[0_0_30px_rgba(244,180,26,0.5)] transition-shadow hover:shadow-[0_0_50px_rgba(244,180,26,0.7)]"
          >
            Explore Menu
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
