"use client";

import { motion } from "framer-motion";
import { Users, ShieldCheck, Star, Heart, TrendingUp } from "lucide-react";
import { coreValues } from "@/data/content";

const iconMap: Record<string, React.ReactNode> = {
  Users: <Users className="w-8 h-8" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8" />,
  Star: <Star className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  TrendingUp: <TrendingUp className="w-8 h-8" />,
};

export default function OurValues() {
  return (
    <section id="values" className="py-24 bg-white dark:bg-navy-950 transition-colors duration-500">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-navy-950 dark:text-white mb-4 transition-colors">Nilai Inti Kami</h2>
          <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full mb-6"></div>
          <p className="text-navy-600 dark:text-navy-200 max-w-2xl mx-auto transition-colors">
            Prinsip-prinsip yang memandu keputusan kami, membentuk budaya kami, dan mendorong kesuksesan bersama.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.5rem)] xl:w-[calc(20%-1.5rem)] group"
            >
              <div className="flex flex-col items-center text-center p-8 rounded-3xl bg-navy-50 dark:bg-navy-900 border border-transparent dark:border-gold-500/10 hover:bg-gold-500 dark:hover:bg-gold-600 transition-colors duration-500 h-full cursor-pointer shadow-sm hover:shadow-xl">
                <div className="w-16 h-16 rounded-full bg-white dark:bg-navy-800 text-navy-950 dark:text-gold-500 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-500">
                  {iconMap[value.icon]}
                </div>
                <h3 className="text-xl font-bold text-navy-950 dark:text-white group-hover:text-navy-950 dark:group-hover:text-white mb-3 transition-colors">{value.title}</h3>
                <p className="text-navy-600 dark:text-navy-200 group-hover:text-navy-900 dark:group-hover:text-navy-100 transition-colors duration-500">
                  {value.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
