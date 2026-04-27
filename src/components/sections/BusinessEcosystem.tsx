"use client";

import { motion } from "framer-motion";
import { Network, ChefHat, Croissant } from "lucide-react";
import { businessUnits } from "@/data/content";

const iconMap: Record<string, React.ReactNode> = {
  Network: <Network className="w-8 h-8" />,
  ChefHat: <ChefHat className="w-8 h-8" />,
  Croissant: <Croissant className="w-8 h-8" />,
};

export default function BusinessEcosystem() {
  return (
    <section id="ecosystem" className="py-24 bg-slate-50 dark:bg-navy-950 transition-colors duration-500">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-navy-950 dark:text-white mb-4">Ekosistem <span className="text-gradient-gold">Kami</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-gold-300 to-gold-600 mx-auto rounded-full mb-6"></div>
          <p className="text-navy-600 dark:text-navy-200 max-w-2xl mx-auto font-sans">
            Beragam unit usaha yang bersatu dalam satu sistem, menghadirkan keunggulan di sektor teknologi dan kuliner.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {businessUnits.map((unit, index) => (
            <motion.div
              key={unit.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative rounded-3xl p-8 bg-white dark:bg-navy-900 border border-navy-100 dark:border-gold-500/20 hover:border-gold-500/50 hover:shadow-[0_20px_40px_rgba(197,142,39,0.15)] dark:hover:shadow-[0_20px_40px_rgba(197,142,39,0.3)] transition-all duration-500 cursor-pointer overflow-hidden z-10"
            >
              {/* Card Glow Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-gold-50 dark:from-gold-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
              
              <div className="w-16 h-16 rounded-2xl bg-navy-50 dark:bg-navy-800 text-gold-500 flex items-center justify-center mb-6 shadow-sm group-hover:bg-gradient-to-br group-hover:from-gold-400 group-hover:to-gold-600 group-hover:text-white group-hover:shadow-[0_0_20px_rgba(197,142,39,0.4)] transition-all duration-500">
                {iconMap[unit.icon]}
              </div>
              <div className="text-sm font-semibold text-gold-600 mb-2 uppercase tracking-wider font-sans">{unit.category}</div>
              <h3 className="text-2xl font-serif font-bold text-navy-950 dark:text-white group-hover:text-gold-600 dark:group-hover:text-gold-400 mb-4 transition-colors duration-500">{unit.name}</h3>
              <p className="text-navy-600 dark:text-navy-200 group-hover:text-navy-800 dark:group-hover:text-white transition-colors duration-500 mb-6 font-sans">
                {unit.description}
              </p>
              <div className="text-sm font-medium text-navy-400 dark:text-navy-400 group-hover:text-gold-500 transition-colors duration-500">
                Est. {unit.year}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
