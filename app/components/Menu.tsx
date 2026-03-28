"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuItem, { MenuItemData } from "./MenuItem";
import clsx from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

// Menu Data Hierarchy
const menuCategories = [
  "Appetizers & Soups",
  "Steaks",
  "Chicken",
  "Burgers",
  "Platters",
  "Drinks",
] as const;

type CategoryType = typeof menuCategories[number];

const menuData: Record<CategoryType, { title: string; subtitle?: string; items: MenuItemData[] }> = {
  Steaks: {
    title: "Steaks",
    subtitle: "(West Texas Style) Served with 2 sides and 1 sauce.",
    items: [
      { name: "Tomahawk (500gm+)", price: "Tk 2950+", description: "A beast of a bone-in ribeye. Highly marbled and incredibly flavorful.", premium: true },
      { name: "Ribeye", price: "Tk 1850", description: "Rich, juicy, and well-marbled cut for ultimate tenderness." },
      { name: "Sirloin", price: "Tk 1650", description: "Lean and bold beefy flavor, grilled to perfection." },
      { name: "Tenderloin", price: "Tk 1750", description: "The most tender cut of beef, mild and melt-in-your-mouth soft." },
      { name: "T-bone", price: "Tk 2100", description: "The best of both worlds: tenderloin and strip steak joined by the bone.", premium: true },
      { name: "Philly Cheese Steak", price: "Tk 1450", description: "Sliced steak smothered in melted cheese and grilled onions." },
      { name: "Baby Back Ribs", price: "Tk 2450", description: "Slow-cooked, fall-off-the-bone ribs glazed in our signature BBQ sauce.", premium: true },
    ]
  },
  Chicken: {
    title: "Chicken",
    subtitle: "(East Texas Style)",
    items: [
      { name: "Cheese Buldak", price: "Tk 650", description: "Spicy fire chicken smothered in melting mozzarella cheese.", premium: true },
      { name: "Thai Grilled", price: "Tk 550", description: "Aromatic lemongrass and chili marinade." },
      { name: "Peri Peri", price: "Tk 580", description: "Spicy and tangy African bird's eye chili glaze." },
      { name: "Mushroom", price: "Tk 590", description: "Topped with a rich, creamy mushroom sauce." },
      { name: "Stuffed Breast", price: "Tk 620", description: "Chicken breast stuffed with spinach and cheese.", premium: true },
      { name: "Jamaican", price: "Tk 550", description: "Bold Caribbean spices and herbs." },
      { name: "BBQ", price: "Tk 550", description: "Classic sweet and smoky Texas BBQ glaze." },
      { name: "Jerk", price: "Tk 580", description: "Traditional spicy and smoky Jamaican jerk seasoning." },
    ]
  },
  Burgers: {
    title: "Burgers",
    items: [
      { name: "Heavy Beef", price: "Tk 650", description: "Our massive signature beef patty with all the fixings.", premium: true },
      { name: "Jalapeno Jack", price: "Tk 550", description: "Spicy jalapenos and melted pepper jack cheese on a beef patty." },
      { name: "Crispy Chicken", price: "Tk 450", description: "Golden fried chicken breast with fresh lettuce and mayo." },
      { name: "BBQ Chicken", price: "Tk 480", description: "Grilled chicken topped with BBQ sauce and onion rings." },
      { name: "Hot Chilli", price: "Tk 450", description: "Spiced beef patty with hot chili sauce." },
      { name: "Beef Cheese", price: "Tk 480", description: "Classic cheeseburger with a premium beef patty." },
      { name: "Jhal Beef", price: "Tk 490", description: "Extremely spicy local flavor profile." },
      { name: "Philly Cheese Beef", price: "Tk 550", description: "Burger topped with philly cheese steak mix." },
    ]
  },
  Platters: {
    title: "Platters",
    subtitle: "(For 2 People)",
    items: [
      { name: "Texas Prime Platter", price: "Tk 3500", description: "A massive sharing board of our best meats, sides, and sauces.", premium: true },
      { name: "Chicken Bonanza", price: "Tk 1850", description: "A selection of our best East Texas chicken dishes and sides." },
      { name: "Surf & Turf", price: "Tk 2800", description: "The ultimate pairing of premium steak and creamy cheese prawns.", premium: true },
      { name: "Philadelphia Platter", price: "Tk 2100", description: "Philly cheese steak variants piled high for sharing." },
    ]
  },
  "Appetizers & Soups": {
    title: "Appetizers & Soups",
    items: [
      { name: "Creamy Cheese Prawns", price: "Tk 750", description: "Plump prawns baked in a rich, bubbling cheese sauce.", premium: true },
      { name: "Vladimir Poutine", price: "Tk 450", description: "Fries topped with cheese curds and rich brown gravy." },
      { name: "Chicken Pops", price: "Tk 350", description: "Bite-sized crispy fried chicken." },
      { name: "Wedges", price: "Tk 250", description: "Seasoned potato wedges." },
      { name: "Calamari", price: "Tk 450", description: "Crispy fried squid rings with dipping sauce." },
      { name: "Wings", price: "Tk 400", description: "Buffalo or BBQ tossed wings." },
      { name: "Soups", price: "Tk 300", description: "Ask server for soup of the day." },
    ]
  },
  Drinks: {
    title: "Drinks",
    items: [
      { name: "Shakes", price: "Tk 350", description: "Peanut Butter Oreo, Chocolate, or Strawberry." },
      { name: "Lemonade", price: "Tk 200", description: "Freshly squeezed." },
      { name: "Iced Tea", price: "Tk 200", description: "Sweet peach or lemon." },
    ]
  }
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState<CategoryType>("Appetizers & Soups");

  const currentCategory = menuData[activeTab];

  return (
    <section id="menu" className="py-24 px-4 w-full bg-charcoal-900 min-h-screen">
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        
        {/* Section Heading */}
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           className="text-center mb-12"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-black text-brand-gold mb-4 relative inline-block">
            Our Menu
            <span className="block w-1/2 h-1 bg-brand-orange mx-auto mt-2 rounded-full"></span>
          </h2>
        </motion.div>

        {/* Interactive Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16 w-full px-2">
          {menuCategories.map((category) => {
            const isActive = activeTab === category;
            return (
              <motion.button
                key={category}
                onClick={() => setActiveTab(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  "relative px-4 py-2 md:px-6 md:py-3 rounded-full font-heading font-bold text-sm md:text-lg transition-colors overflow-hidden",
                  isActive ? "text-charcoal-900" : "text-off-white hover:text-brand-gold bg-charcoal-800"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-brand-gold z-0"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{category}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Menu Items List with AnimatePresence */}
        <div className="w-full max-w-4xl relative min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
              variants={{
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    staggerChildren: 0.1,
                    delayChildren: 0.1
                  }
                }
              }}
              className="flex flex-col gap-2 w-full"
            >
              
              <div className="text-center mb-8 border-b border-charcoal-700/50 pb-6">
                <h3 className="text-3xl font-heading font-bold text-brand-orange mb-2">
                  {currentCategory.title}
                </h3>
                {currentCategory.subtitle && (
                  <p className="text-text-muted italic font-body">
                    {currentCategory.subtitle}
                  </p>
                )}
              </div>

              {currentCategory.items.map((item, index) => (
                <MenuItem key={`${activeTab}-${index}`} item={item} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
        
      </div>
    </section>
  );
}
